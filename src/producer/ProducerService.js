class ProducerService {
  async create(transport, { kind, rtpParameters, appData = {} }) {
    const producer = await transport.produce({
      kind,
      rtpParameters,
      appData
    });

    return producer;
  }
}

module.exports = ProducerService;
