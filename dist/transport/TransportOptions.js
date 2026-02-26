"use strict";

var rtc = require("../config/rtc");
module.exports = function getTransportOptions() {
  return {
    listenIps: rtc.webRtcTransport.listenIps,
    enableUdp: rtc.webRtcTransport.enableUdp,
    enableTcp: rtc.webRtcTransport.enableTcp,
    preferUdp: rtc.webRtcTransport.preferUdp,
    initialAvailableOutgoingBitrate: rtc.webRtcTransport.initialAvailableOutgoingBitrate
  };
};