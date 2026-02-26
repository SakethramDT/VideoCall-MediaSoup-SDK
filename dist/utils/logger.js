"use strict";

var pino = require("pino");
var fs = require("fs");
var path = require("path");
var rootDir = path.resolve(__dirname, "../../");
var logsDir = path.join(rootDir, "logs");
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, {
    recursive: true
  });
}

// IST date for filename (YYYY-MM-DD)
var date = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kolkata"
}).format(new Date());
var logFilePath = path.join(logsDir, "".concat(date, "_log.log"));
var streams = [{
  stream: process.stdout
}, {
  stream: fs.createWriteStream(logFilePath, {
    flags: "a"
  })
}];
var logger = pino({
  level: process.env.LOG_LEVEL || "info",
  base: {
    service: "media-sdk"
  },
  timestamp: function timestamp() {
    var parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    }).formatToParts(new Date());
    var get = function get(type) {
      return parts.find(function (p) {
        return p.type === type;
      }).value;
    };
    var formatted = "".concat(get("year"), "-").concat(get("month"), "-").concat(get("day"), " ") + "".concat(get("hour"), ":").concat(get("minute"), ":").concat(get("second"));
    return ",\"time\":\"".concat(formatted, "\"");
  }
}, pino.multistream(streams));
module.exports = logger;