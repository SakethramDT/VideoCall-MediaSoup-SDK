const mediasoup = require("mediasoup");
const os = require("os");
const rtc = require("../config/rtc");
const log = require("../utils/logger");

class WorkerPool {
  constructor() {
    this.workers = [];
    this.index = 0;
    this.started = false;
  }

  async start() {
    const cpuCount = os.cpus().length;
    /* Each iteration: Spawns one OS process, Allocates a slice of UDP ports, Starts listening for RTP traffic */
    for (let i = 0; i < cpuCount; i++) {
      const worker = await mediasoup.createWorker({
        rtcMinPort: rtc.rtcMinPort,
        rtcMaxPort: rtc.rtcMaxPort
      });

      log.info(
        { workerPid: worker.pid },
        "mediasoup worker created"
      );

      worker.on("died", () => {
        log.error(
          { workerPid: worker.pid },
          "mediasoup worker died – process restart required"
        );
        // Do NOT restart here – let process manager handle it
      });

      this.workers.push(worker);
    }

    if (this.workers.length === 0) {
      throw new Error("No mediasoup workers created");
    }

    this.started = true;

    log.info(
      { workers: this.workers.length },
      "mediasoup workers started"
    );
  }

  getWorker() {
    if (!this.started) {
      throw new Error("WorkerPool not started");
    }

    if (this.workers.length === 0) {
      throw new Error("No available mediasoup workers");
    }

    const worker = this.workers[this.index];
    this.index = (this.index + 1) % this.workers.length;

    return worker;
  }

  /**
   * Optional – graceful shutdown
   */
  async close() {
    for (const worker of this.workers) {
      try {
        await worker.close();
      } catch (_) {}
    }

    this.workers = [];
    this.started = false;
  }
}

module.exports = WorkerPool;
