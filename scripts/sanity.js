const { MediaSDK } = require("../index");

(async () => {
  const media = new MediaSDK();

  console.log("Starting Media SDK...");
  await media.start();

  const room = await media.getOrCreateRoom("test-room");
  console.log("Room created:", room.id);

  const peer = media.createPeer("peer-1");
  room.addPeer(peer);

  console.log("Peer added:", peer.id);

  process.exit(0);
})();
