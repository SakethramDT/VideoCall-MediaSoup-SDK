const log = require("../utils/logger");

class Room {
  constructor(id, router) {
    this.id = id;
    this.router = router;
    this.iceServers = [];
    this.peers = new Map();

    this.lastActiveAt = Date.now();
    this.idleTimer = null;

    this.activeSpeakerObserver = null;
    this.currentActiveSpeaker = null;

    // optional callback set by backend
    this.onActiveSpeakerChanged = null;
  }

  markActive() {
    this.lastActiveAt = Date.now();
  }
  // Room.js
getPeerByTransportId(transportId) {
  for (const peer of this.peers.values()) {
    if (peer.transports?.has(transportId)) {
      return peer;
    }
  }
  return null;
}

  addPeer(peer) {
    if (this.peers.has(peer.id)) {
      throw new Error("Peer already exists in room");
    }

    this.peers.set(peer.id, peer);
    this.markActive();

    log.info(
      { roomId: this.id, peerId: peer.id },
      "peer added to room"
    );
  }
  
  removePeer(peerId) {
    const peer = this.peers.get(peerId);
    if (!peer) return;

    peer.close();
    this.peers.delete(peerId);
    this.markActive();

    log.info(
      { roomId: this.id, peerId },
      "peer removed from room"
    );
  }

  isEmpty() {
    return this.peers.size === 0;
  }
  setIceServers(iceServers) {
      if (!Array.isArray(iceServers) || iceServers.length === 0) {
        log.warn(
          { roomId: this.id },
          "setIceServers called with empty list"
        );
        return;
      }

      this.iceServers = iceServers;

      log.info(
        { roomId: this.id, iceServersCount: iceServers.length },
        "ICE servers set on room"
      );
    }

  /* ---------------- Active speaker ---------------- */

  async initActiveSpeakerObserver() {
    this.activeSpeakerObserver =
      await this.router.createAudioLevelObserver({
        maxEntries: 1,
        threshold: -80,
        interval: 800
      });

    this.activeSpeakerObserver.on("volumes", volumes => {
      if (!volumes.length) return;

      const { producer } = volumes[0];
      this.handleActiveSpeaker(producer);
    });

    this.activeSpeakerObserver.on("silence", () => {
      this.handleSilence();
    });

    log.info(
      { roomId: this.id },
      "active speaker observer initialized"
    );
  }

  handleActiveSpeaker(producer) {
    const peerId = this.findPeerByProducer(producer.id);
    if (!peerId) return;

    if (this.currentActiveSpeaker === peerId) return;

    this.currentActiveSpeaker = peerId;
    this.onActiveSpeakerChanged?.(peerId);

    log.info(
      { roomId: this.id, peerId },
      "active speaker changed"
    );
  }

  handleSilence() {
    if (!this.currentActiveSpeaker) return;

    this.currentActiveSpeaker = null;
    this.onActiveSpeakerChanged?.(null);

    log.info(
      { roomId: this.id },
      "active speaker silence"
    );
  }

  findPeerByProducer(producerId) {
    for (const [peerId, peer] of this.peers.entries()) {
      if (peer.producers.has(producerId)) {
        return peerId;
      }
    }
    return null;
  }

  /* ---------------- Consume logic ---------------- */

  //  async autoConsume({ producerPeerId, producer, rtpCapabilities }) {
  async autoConsume({ producerPeerId, producer }) {

    for (const [peerId, peer] of this.peers.entries()) {
      if (peerId === producerPeerId) continue;
      if (typeof peer.onNewConsumer !== "function") continue;

      if (!peer.rtpCapabilities) {
        log.warn(
          { peerId },
          "skipping consume: peer has no rtpCapabilities"
        );
        continue;
      }

      try {
        const transport = peer.getConsumerTransport();
        if (!transport) continue;

        const consumerParams = await peer.consume(
          this.router,
          transport.id,
          producer,
          peer.rtpCapabilities
        );

        peer.onNewConsumer?.(consumerParams);
      } catch (err) {
        log.warn(
          { peerId, producerId: producer.id, error: err.message },
          "auto-consume failed"
        );
      }
    }


    this.markActive();
  }

  /**
   * Late joiner consumes all existing producers in the room
   */
//    async handleLateJoin(peer) {
//   // 1. Create recv transport if not exists
//   await this.transportService.createRecvTransport(peer);

//   // 2. For EVERY existing producer in room
//   for (const otherPeer of this.peers.values()) {
//     if (otherPeer === peer) continue;

//     for (const producer of otherPeer.producers.values()) {
//       // 3. Check canConsume
//       if (!this.router.canConsume({
//         producerId: producer.id,
//         rtpCapabilities: peer.rtpCapabilities
//       })) continue;

//       // 4. Create consumer
//       const consumer = await peer.consumerService.create({
//         producer
//       });
//       log.info("handleLateJoin called", {
//         peerId: peer.id,
//         producersInRoom: totalProducers
//       });

//       // 5. Notify client
//       peer.socket.send(JSON.stringify({
//         type: "new-consumer",
//         payload: {
//           consumerId: consumer.id,
//           producerId: producer.id,
//           kind: consumer.kind,
//           rtpParameters: consumer.rtpParameters
//         }
//       }));
//     }
//   }
// }


  /* ---------------- Room lifecycle ---------------- */

  startIdleTimer(onIdle, timeoutMs = 5 * 60 * 1000) {
    if (this.idleTimer) return;

    this.idleTimer = setInterval(() => {
      if (this.peers.size > 0) return;

      const idleFor = Date.now() - this.lastActiveAt;
      if (idleFor >= timeoutMs) {
        log.info(
          { roomId: this.id },
          "room idle timeout reached, cleaning up"
        );
        clearInterval(this.idleTimer);
        onIdle(this.id);
      }
    }, 30_000);
  }

  close() {
    log.info(
      { roomId: this.id },
      "closing room"
    );

    this.peers.forEach(peer => peer.close());
    this.peers.clear();

    this.activeSpeakerObserver?.close();
  }
}

module.exports = Room;
