class ConsumerService {
  async create(router, transport, producer, rtpCapabilities) {
    if (!router.canConsume({
      producerId: producer.id,
      rtpCapabilities
    })) {
      throw new Error("Cannot consume producer");
    }

    const consumer = await transport.consume({
      producerId: producer.id,
      rtpCapabilities,
      paused: false
    });

    // For simulcast, start with the lowest spatial layer
    await consumer.setPreferredLayers({
      spatialLayer: 0,
      temporalLayer: 0
    });

    return {
      consumer,
      params: {
        id: consumer.id,
        producerId: producer.id,
        kind: consumer.kind,
        rtpParameters: consumer.rtpParameters
      }
    };
  }
}

module.exports = ConsumerService;
