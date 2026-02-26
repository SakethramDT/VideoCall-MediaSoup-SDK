const getTransportOptions = require("./TransportOptions");
const log = require("../utils/logger");

class TransportService {
  async create(router) {
    const transport = await router.createWebRtcTransport(
      getTransportOptions()
    );

    return {
      transport,
      params: {
        id: transport.id,
        iceParameters: transport.iceParameters,
        iceCandidates: transport.iceCandidates,
        dtlsParameters: transport.dtlsParameters
      }
    }; 
  }
  async restartIce(transport) {
    log.warn(
      { transportId: transport.id },
      "restarting ICE"
    );

    const iceParameters = await transport.restartIce();

    return iceParameters;
  }
  async connect(transport, dtlsParameters) {
    await transport.connect({ dtlsParameters });
  }

  close(transport) {
    transport.close();
  }
}

module.exports = TransportService;
