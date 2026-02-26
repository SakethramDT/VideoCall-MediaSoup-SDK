"use strict";

module.exports = {
  simulcast: {
    video: {
      low: {
        scaleResolutionDownBy: 4,
        maxBitrate: 150000
      },
      medium: {
        scaleResolutionDownBy: 2,
        maxBitrate: 500000
      },
      high: {
        scaleResolutionDownBy: 1,
        maxBitrate: 1500000
      }
    }
  }
};