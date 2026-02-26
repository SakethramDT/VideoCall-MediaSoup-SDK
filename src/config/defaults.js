module.exports = {
  simulcast: {
    video: {
      low: { scaleResolutionDownBy: 4, maxBitrate: 150_000 },
      medium: { scaleResolutionDownBy: 2, maxBitrate: 500_000 },
      high: { scaleResolutionDownBy: 1, maxBitrate: 1_500_000 }
    }
  }
};
