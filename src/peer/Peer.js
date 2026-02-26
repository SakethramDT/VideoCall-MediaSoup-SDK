const TransportService = require("../transport/TransportService");
const ProducerService = require("../producer/ProducerService");
const ConsumerService = require("../consumer/ConsumerService");
const log = require("../utils/logger");

class Peer {
  constructor(id) {
    this.id = id;

    this.transports = new Map();
    this.producers = new Map();
    this.consumers = new Map();
    this.rtpCapabilities = null;
    this.transportService = new TransportService();
    this.producerService = new ProducerService();
    this.consumerService = new ConsumerService();

    this.lastActiveAt = Date.now();

    // optional callback 
    this.onNewConsumer = null;
  }
  
  markActive() {
    this.lastActiveAt = Date.now();
  }
  setRtpCapabilities(rtpCapabilities) {
    this.rtpCapabilities = rtpCapabilities;
  }

  /* ---------------- Transports ---------------- */

  async createTransport(room, direction = "send") {
    if (!["send", "recv"].includes(direction)) {
      throw new Error("Transport direction must be 'send' or 'recv'");
    }

    for (const t of this.transports.values()) {
      if (t.appData?.direction === direction) {
        throw new Error(`Transport for direction '${direction}' already exists`);
      }
    }

    const { transport, params } =
      await this.transportService.create(room.router);

    transport.appData = { direction };
    transport.on("dtlsstatechange", state => {
      log.info(
        { peerId: this.id, transportId: transport.id, direction, state },
        "transport DTLS state changed"
      );
      if (state === "closed") {
        this.transports.delete(transport.id);
      }
    });

    transport.on("icestatechange", state => {
      log.info(
        { peerId: this.id, transportId: transport.id, direction, state },
        "transport ICE state changed"
      );
      // Keep transport on transient "disconnected" states.
      if (state === "closed") {
        this.transports.delete(transport.id);
      }
    });

    transport.on("iceselectedtuplechange", tuple => {
      log.info(
        {
          peerId: this.id,
          transportId: transport.id,
          direction,
          protocol: tuple?.protocol,
          localIp: tuple?.localIp,
          localPort: tuple?.localPort,
          remoteIp: tuple?.remoteIp,
          remotePort: tuple?.remotePort
        },
        "transport ICE tuple selected"
      );
    });

    this.transports.set(transport.id, transport);

    return { transport, params };
  }

  async connectTransport(transportId, dtlsParameters) {
    const transport = this.transports.get(transportId);
    if (!transport) throw new Error("Transport not found");

    await this.transportService.connect(transport, dtlsParameters);
    this.markActive();

    log.info(
      { peerId: this.id, transportId },
      "transport connected"
    );
  }

  async restartIce(transportId) {
    const transport = this.transports.get(transportId);
    if (!transport) throw new Error("Transport not found");

    const iceParameters =
      await this.transportService.restartIce(transport);

    this.markActive();

    log.warn(
      { peerId: this.id, transportId },
      "ICE restart completed"
    );

    return iceParameters;
  }

  /* ---------------- Produce / Consume ---------------- */

  async produce(transportId, produceParams, room) {
    const transport = this.transports.get(transportId);
    if (!transport) throw new Error("Transport not found");

    const producer = await this.producerService.create(
      transport,
      produceParams
    );
    producer.on("transportclose", () => {
      this.producers.delete(producer.id);
    });

    producer.on("close", () => {
      this.producers.delete(producer.id);
    });

    this.producers.set(producer.id, producer);
    this.markActive();

    log.info(
      {
        peerId: this.id,
        producerId: producer.id,
        kind: producer.kind
      },
      "producer created"
    );

    // add audio producer to active speaker observer
    if (
      producer.kind === "audio" &&
      room.activeSpeakerObserver
    ) {
      room.activeSpeakerObserver.addProducer({
        producerId: producer.id
      });
    }

    await room.autoConsume({
      producerPeerId: this.id,
      producer,
      // rtpCapabilities: produceParams.rtpCapabilities
    });

    return producer;
  }

  async consume(router, transportId, producer, rtpCapabilities) {
    const transport = this.transports.get(transportId);
    if (!transport) throw new Error("Transport not found");

    const { consumer, params } =
      await this.consumerService.create(
        router,
        transport,
        producer,
        rtpCapabilities
      );

    this.consumers.set(consumer.id, consumer);

    log.info(
      {
        peerId: this.id,
        consumerId: consumer.id,
        producerId: producer.id
      },
      "consumer created"
    );

    return params;
  }

  async setConsumerLayers(consumerId, { spatialLayer, temporalLayer }) {
    const consumer = this.consumers.get(consumerId);
    if (!consumer) return;

    await consumer.setPreferredLayers({
      spatialLayer,
      temporalLayer
    });
  }

  getConsumerTransport() {
    for (const transport of this.transports.values()) {
      if (transport.appData?.direction === "recv") {
        return transport;
      }
    }
    return null;
  }

  /* ---------------- Cleanup ---------------- */

  close() {
    log.info(
      { peerId: this.id },
      "closing peer"
    );

    this.consumers.forEach(c => c.close());
    this.producers.forEach(p => p.close());
    this.transports.forEach(t => t.close());

    this.consumers.clear();
    this.producers.clear();
    this.transports.clear();
  }
}

module.exports = Peer;
