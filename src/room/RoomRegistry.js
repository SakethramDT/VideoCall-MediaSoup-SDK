const Room = require("./Room");
const log = require("../utils/logger");

class RoomRegistry {
  constructor(workerPool, routerManager) {
    this.rooms = new Map();
    this.workerPool = workerPool;
    this.routerManager = routerManager;
    // this.iceServers = iceServers;
  }

  async getOrCreate(roomId) {
    if (this.rooms.has(roomId)) {
      return this.rooms.get(roomId);
    }

    const worker = this.workerPool.getWorker();
    const router = await this.routerManager.createRouter(worker);

    // 🔑 Inject ICE servers into Room
    const room = new Room(roomId, router);

    await room.initActiveSpeakerObserver();

    room.startIdleTimer(id => this.remove(id));

    this.rooms.set(roomId, room);

    log.info(
      { roomId },
      "room created"
    );

    return room;
  }

  get(roomId) {
    return this.rooms.get(roomId);
  }

  remove(roomId) {
    const room = this.rooms.get(roomId);
    if (!room) return;

    room.close();
    this.rooms.delete(roomId);

    log.info(
      { roomId },
      "room removed"
    );
  }

  closeAll() {
    for (const roomId of this.rooms.keys()) {
      this.remove(roomId);
    }
  }
}

module.exports = RoomRegistry;
