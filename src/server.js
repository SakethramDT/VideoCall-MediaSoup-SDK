/**
 * server.js
 * Thin HTTP adapter over MediaSDK (FIXED)
 */

const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const MediaSDK = require("./MediaSDK");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const MEDIA_JWT_PUBLIC_KEY =
  process.env.MEDIA_JWT_PUBLIC_KEY?.replace(/\\n/g, "\n");

if (!MEDIA_JWT_PUBLIC_KEY) {
  console.error("❌ MEDIA_JWT_PUBLIC_KEY not set");
  process.exit(1);
}

/* =====================================================
   INIT MEDIASDK
===================================================== */

const mediaSDK = new MediaSDK();

(async () => {
  await mediaSDK.start();
  console.log("✅ MediaSDK started");
})();

/* =====================================================
   AUTH
===================================================== */

function authenticate(req) {
  const auth = req.headers.authorization;
  if (!auth?.startsWith("Bearer ")) {
    throw new Error("Missing Authorization");
  }
  const token = auth.slice(7);
  return jwt.verify(token, MEDIA_JWT_PUBLIC_KEY, { algorithms: ["RS256"] });
}

function handleError(res, err) {
  console.error("❌ API Error:", err.message);
  res.status(500).json({ error: err.message });
}

function findPeerWithResource(resourceType, resourceId) {
  const registry = mediaSDK.rooms?.rooms;
  if (!registry || !(registry instanceof Map)) return null;

  for (const [roomId, room] of registry.entries()) {
    for (const peer of room.peers.values()) {
      const collection = peer?.[resourceType];
      if (collection?.has(resourceId)) {
        return { roomId, room, peer };
      }
    }
  }

  return null;
}

/* =====================================================
   RTP CAPABILITIES
===================================================== */

app.get("/rtp-capabilities", async (req, res) => {
  try {
    authenticate(req);

    const { roomId } = req.query;
    const room = await mediaSDK.getOrCreateRoom(roomId);

    res.json({ rtpCapabilities: room.router.rtpCapabilities });
  } catch (err) {
    handleError(res, err);
  }
});

/* =====================================================
   JOIN
===================================================== */

app.post("/join", async (req, res) => {
  try {
    authenticate(req);

    const { roomId, peerId, iceServers } = req.body;
    const room = await mediaSDK.getOrCreateRoom(roomId);

    if (room.peers.has(peerId)) {
      room.removePeer(peerId);
    }

    if (Array.isArray(iceServers)) {
      room.setIceServers(iceServers);
    }

    const peer = mediaSDK.createPeer(peerId);
    room.addPeer(peer);

    res.json({ joined: true });
  } catch (err) {
    handleError(res, err);
  }
});

/* =====================================================
   RTP CAPS
===================================================== */

app.post("/set-rtp-capabilities", async (req, res) => {
  try {
    authenticate(req);

    const { roomId, peerId, rtpCapabilities } = req.body;
    const room = await mediaSDK.getOrCreateRoom(roomId);
    const peer = room.peers.get(peerId);

    peer.setRtpCapabilities(rtpCapabilities);
    res.json({ ok: true });
  } catch (err) {
    handleError(res, err);
  }
});

/* =====================================================
   TRANSPORT
===================================================== */

app.post("/create-transport", async (req, res) => {
  try {
    authenticate(req);

    const { roomId, peerId, direction } = req.body;
    const room = await mediaSDK.getOrCreateRoom(roomId);
    const peer = room.peers.get(peerId);

    const { params } = await peer.createTransport(room, direction);
    res.json(params);
  } catch (err) {
    handleError(res, err);
  }
});

app.post("/connect-transport", async (req, res) => {
  try {
    authenticate(req);

    const { roomId, transportId, dtlsParameters } = req.body;
    const room = await mediaSDK.getOrCreateRoom(roomId);
    const peer = room.getPeerByTransportId(transportId);

    await peer.connectTransport(transportId, dtlsParameters);
    res.json({ ok: true });
  } catch (err) {
    handleError(res, err);
  }
});

/* =====================================================
   PRODUCE
===================================================== */

app.post("/produce", async (req, res) => {
  try {
    authenticate(req);

    const { roomId, peerId, transportId, kind, rtpParameters } = req.body;
    const room = await mediaSDK.getOrCreateRoom(roomId);
    const peer = room.peers.get(peerId);

    const producer = await peer.produce(
      transportId,
      { kind, rtpParameters },
      room
    );

    producer.appData.peerId = peerId;
    res.json({ producerId: producer.id });
  } catch (err) {
    handleError(res, err);
  }
});

/* =====================================================
   CONSUME (FIXED)
===================================================== */

app.post("/consume", async (req, res) => {
  try {
    authenticate(req);

    const { roomId, peerId, transportId, producerId, rtpCapabilities } = req.body;
    const room = await mediaSDK.getOrCreateRoom(roomId);
    const peer = room.peers.get(peerId);

    let producer;
    for (const p of room.peers.values()) {
      if (p.producers.has(producerId)) {
        producer = p.producers.get(producerId);
        break;
      }
    }
    if (!producer) throw new Error("Producer not found");

    const consumerParams = await peer.consume(
      room.router,
      transportId,
      producer,
      rtpCapabilities
    );

    res.json({
      id: consumerParams.id,
      producerId,
      kind: consumerParams.kind,
      rtpParameters: consumerParams.rtpParameters,
      appData: {
        peerId: producer.appData.peerId
      }
    });
  } catch (err) {
    handleError(res, err);
  }
});

/* =====================================================
   RESUME CONSUMER (SAFE)
===================================================== */

app.post("/resume-consumer", async (req, res) => {
  try {
    const { roomId, peerId, consumerId } = req.body;
    const room = await mediaSDK.getRoom(roomId);
    const peer = room?.peers.get(peerId);
    const consumer = peer?.consumers.get(consumerId);

    if (consumer && !consumer.closed && consumer.paused) {
      await consumer.resume();
    }

    res.json({ ok: true });
  } catch {
    res.json({ ok: true });
  }
});

/* =====================================================
   CLEANUP RESOURCE ENDPOINTS
===================================================== */

app.post("/close-consumer", async (req, res) => {
  try {
    const { consumerId } = req.body;
    const holder = findPeerWithResource("consumers", consumerId);
    const consumer = holder?.peer?.consumers?.get(consumerId);

    if (consumer && !consumer.closed) {
      consumer.close();
    }

    res.json({ ok: true });
  } catch {
    res.json({ ok: true });
  }
});

app.post("/close-producer", async (req, res) => {
  try {
    const { producerId } = req.body;
    const holder = findPeerWithResource("producers", producerId);
    const producer = holder?.peer?.producers?.get(producerId);

    if (producer && !producer.closed) {
      producer.close();
    }

    res.json({ ok: true });
  } catch {
    res.json({ ok: true });
  }
});

app.post("/close-transport", async (req, res) => {
  try {
    const { transportId } = req.body;
    const holder = findPeerWithResource("transports", transportId);
    const transport = holder?.peer?.transports?.get(transportId);

    if (transport && !transport.closed) {
      transport.close();
    }

    res.json({ ok: true });
  } catch {
    res.json({ ok: true });
  }
});

/* =====================================================
   LEAVE
===================================================== */

app.post("/leave", async (req, res) => {
  try {
    const { roomId, peerId } = req.body;
    const room = await mediaSDK.getRoom(roomId);

    if (room?.peers.has(peerId)) {
      room.removePeer(peerId);
    }

    if (room?.isEmpty()) {
      await mediaSDK.closeRoom(roomId);
    }

    res.json({ ok: true });
  } catch {
    res.json({ ok: true });
  }
});

/* =====================================================
   START
===================================================== */

app.listen(PORT, () => {
  console.log(`🚀 MediaSDK running on :${PORT}`);
});
