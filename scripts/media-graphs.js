const { MediaSDK } = require("../index");

(async () => {
  const media = new MediaSDK();
  await media.start();

  const room = await media.getOrCreateRoom("room-1");

  const alice = media.createPeer("alice");
  const bob = media.createPeer("bob");

  room.addPeer(alice);
  room.addPeer(bob);

  const { transport: sendTransport } =
    await alice.createTransport(room.router, "send");

  const { transport: recvTransport } =
    await bob.createTransport(room.router, "recv");

  console.log("Transports created:");
  console.log(sendTransport.id, recvTransport.id);

  console.log("Media graph setup OK");
  process.exit(0);
})();
