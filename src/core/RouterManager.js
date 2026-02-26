const log = require("../utils/logger");
const codecs = require("../config/codecs");

class RouterManager {
  async createRouter(worker) {
    if (!worker) {
      throw new Error("Cannot create router: worker is undefined");
    }

    try {
      log.info(
        { workerPid: worker.pid },
        "creating router"
      );

      const router = await worker.createRouter({
        mediaCodecs: codecs
      });
      log.info(
        {
          routerId: router.id,
          codecs: router.rtpCapabilities.codecs.map(c => ({
            kind: c.kind,
            mimeType: c.mimeType
          }))
        },
        "router RTP codecs"
      );
      log.info(
        { routerId: router.id, workerPid: worker.pid },
        "router created"
      );

      return router;
    } catch (error) {
      log.error(
        {
          workerPid: worker.pid,
          error: error.message
        },
        "failed to create router"
      );
      throw error;
    }
  }
}

module.exports = RouterManager;
