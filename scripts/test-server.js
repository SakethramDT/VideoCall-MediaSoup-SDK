const WebSocket = require("ws");
const { MediaSDK } = require("../index");

console.log("[BOOT] Starting WebSocket server...");

const wss = new WebSocket.Server({ port: 3001 });
const media = new MediaSDK();

(async () => {
  try {
    console.log("[MEDIA] Starting Media SDK...");
    await media.start();
    console.log("[MEDIA] Media SDK started successfully");
  } catch (err) {
    console.error("[MEDIA] Failed to start Media SDK:", err);
  }
})();

wss.on("connection", ws => {
  console.log("[WS] New client connected");

  let room = null;
  let peer = null;
  let alive = true;

  ws.on("message", async msg => {
    if (!alive) {
      console.warn("[WS] Received message after socket closed, ignoring");
      return;
    }

    console.log("[WS] Message received:", msg.toString());

    let data;
    try {
      data = JSON.parse(msg);
      console.log("[WS] Parsed message:", data);
    } catch (err) {
      console.error("[WS] Invalid JSON message:", err);
      return;
    }

    try {
      // 1. Join
      if (data.type === "join") {
        console.log(`[ROOM] Join request → roomId=${data.roomId}, peerId=${data.peerId}`);

        room = await media.getOrCreateRoom(data.roomId);
        console.log(`[ROOM] Room ready: ${data.roomId}`);

        peer = media.createPeer(data.peerId);
        console.log(`[PEER] Peer created: ${data.peerId}`);

        room.addPeer(peer);
        console.log(`[ROOM] Peer added to room`);

        ws.send(JSON.stringify({
          type: "joined",
          routerRtpCapabilities: room.router.rtpCapabilities
        }));
        console.log("[WS] Sent 'joined' message with router capabilities");

        // Hook for new consumers
        peer.onNewConsumer = params => {
          console.log(`[CONSUMER] New consumer for peer ${peer.id}:`, params);
          ws.send(JSON.stringify({
            type: "new-consumer",
            params
          }));
        };
      }

      // 2. Create transport
      if (data.type === "create-transport") {
        if (!peer || !room) {
          console.warn("[TRANSPORT] Peer or room not initialized, ignoring create-transport");
          return;
        }

        console.log(`[TRANSPORT] Creating transport for direction=${data.direction}`);
        const { params } = await peer.createTransport(room.router, data.direction);

        console.log("[TRANSPORT] Transport created:", params);

        ws.send(JSON.stringify({
          type: "transport-created",
          direction: data.direction,
          params
        }));
        console.log("[WS] Sent transport parameters to client");
      }

      // 3. Connect transport
      if (data.type === "connect-transport") {
        if (!peer) {
          console.warn("[TRANSPORT] Peer not initialized, ignoring connect-transport");
          return;
        }

        console.log(`[TRANSPORT] Connecting transport id=${data.transportId}`);
        await peer.connectTransport(data.transportId, data.dtlsParameters);
        console.log(`[TRANSPORT] Transport id=${data.transportId} connected`);
      }

      // 4. Produce
      if (data.type === "produce") {
        if (!peer || !room) {
          console.warn("[PRODUCE] Peer or room not initialized, ignoring produce");
          return;
        }

        console.log(`[PRODUCE] Producing on transport id=${data.transportId}`);
        const producer = await peer.produce(data.transportId, data.produceParams, room);

        console.log(`[PRODUCE] Producer created with id=${producer.id}`);
        ws.send(JSON.stringify({
          type: "produced",
          producerId: producer.id
        }));
        console.log("[WS] Sent 'produced' message with producer id");
      }
    } catch (err) {
      console.error("[ERROR] Error handling message:", err);
    }
  });

  ws.on("close", () => {
    console.log("[WS] Client disconnected");
    alive = false;

    if (peer && room) {
      console.log(`[ROOM] Cleaning up peer ${peer.id} from room`);
      try {
        room.removePeer?.(peer);
      } catch (err) {
        console.error("[ROOM] Error removing peer:", err);
      }
    }
  });

  ws.on("error", err => {
    console.error("[WS] WebSocket error:", err);
  });
});

console.log("[BOOT] WebSocket server running on ws://localhost:3001");
