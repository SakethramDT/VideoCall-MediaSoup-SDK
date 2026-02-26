const WorkerPool = require("./core/WorkerPool");
const RouterManager = require("./core/RouterManager");
const RoomRegistry = require("./room/RoomRegistry");
const Peer = require("./peer/Peer");


class MediaSDK {
  constructor() {
    this.workerPool = new WorkerPool();
    this.routerManager = new RouterManager();
    this.rooms = null;
        
  }

  async start() {
    await this.workerPool.start();
    this.rooms = new RoomRegistry(
      this.workerPool,
      this.routerManager,

    );
  }

  //Added error handling if MediaSDK is not started 
  async getOrCreateRoom(roomId) {
    if (!this.rooms) {
      throw new Error("MediaSDK not started. Call start() first.");
    }
    return this.rooms.getOrCreate(roomId);
  }
  async getRoom(roomId) {
    if (!this.rooms) return null;
    return this.rooms.get(roomId);
  }
  async close() {
    if (this.rooms) {
      this.rooms.closeAll?.();
    }
    await this.workerPool.close?.();
  }

  createPeer(peerId) {
    return new Peer(peerId);
  }
}

module.exports = MediaSDK;
