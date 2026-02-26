const pino = require("pino");
const fs = require("fs");
const path = require("path");

const rootDir = path.resolve(__dirname, "../../");
const logsDir = path.join(rootDir, "logs");

if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

// IST date for filename (YYYY-MM-DD)
const date = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kolkata",
}).format(new Date());

const logFilePath = path.join(logsDir, `${date}_log.log`);

const streams = [
  { stream: process.stdout },
  { stream: fs.createWriteStream(logFilePath, { flags: "a" }) },
];

const logger = pino(
  {
    level: process.env.LOG_LEVEL || "info",
    base: {
      service: "media-sdk",
    },
    timestamp: () => {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).formatToParts(new Date());

      const get = (type) => parts.find(p => p.type === type).value;

      const formatted = `${get("year")}-${get("month")}-${get("day")} ` +
                        `${get("hour")}:${get("minute")}:${get("second")}`;

      return `,"time":"${formatted}"`;
    },
  },
  pino.multistream(streams)
);

module.exports = logger;
