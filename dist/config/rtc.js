"use strict";

function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
var os = require("os");
var REQUIRED_RTC_MIN_PORT = 49150;
var REQUIRED_RTC_MAX_PORT = 65500;
function parsePortInRequiredRange(rawValue, fallback, envName) {
  if (rawValue === undefined || rawValue === null || rawValue === "") {
    return fallback;
  }
  var parsed = Number(rawValue);
  if (!Number.isInteger(parsed)) {
    console.warn("[RTC] ".concat(envName, "=").concat(rawValue, " is not an integer; using ").concat(fallback));
    return fallback;
  }
  if (parsed < REQUIRED_RTC_MIN_PORT || parsed > REQUIRED_RTC_MAX_PORT) {
    console.warn("[RTC] ".concat(envName, "=").concat(parsed, " is outside required range ").concat(REQUIRED_RTC_MIN_PORT, "-").concat(REQUIRED_RTC_MAX_PORT, "; using ").concat(fallback));
    return fallback;
  }
  return parsed;
}
function resolvePortRange() {
  var minPort = parsePortInRequiredRange(process.env.RTC_MIN_PORT, REQUIRED_RTC_MIN_PORT, "RTC_MIN_PORT");
  var maxPort = parsePortInRequiredRange(process.env.RTC_MAX_PORT, REQUIRED_RTC_MAX_PORT, "RTC_MAX_PORT");
  if (minPort > maxPort) {
    console.warn("[RTC] Invalid range RTC_MIN_PORT=".concat(minPort, " > RTC_MAX_PORT=").concat(maxPort, "; using required range ").concat(REQUIRED_RTC_MIN_PORT, "-").concat(REQUIRED_RTC_MAX_PORT));
    return {
      min: REQUIRED_RTC_MIN_PORT,
      max: REQUIRED_RTC_MAX_PORT
    };
  }
  return {
    min: minPort,
    max: maxPort
  };
}
function isPrivateIpv4(ip) {
  if (ip.startsWith("10.")) return true;
  if (ip.startsWith("192.168.")) return true;
  if (ip.startsWith("172.")) {
    var second = Number(ip.split(".")[1]);
    return second >= 16 && second <= 31;
  }
  return false;
}
function isVirtualInterfaceName(name) {
  var n = String(name || "").toLowerCase();
  return n.includes("vethernet") || n.includes("virtual") || n.includes("vmware") || n.includes("hyper-v") || n.includes("docker") || n.includes("wsl") || n.includes("loopback");
}
function getLocalIpCandidates() {
  var interfaces = os.networkInterfaces();
  var candidates = [];
  var seen = new Set();
  for (var _i = 0, _Object$entries = Object.entries(interfaces); _i < _Object$entries.length; _i++) {
    var _Object$entries$_i = _slicedToArray(_Object$entries[_i], 2),
      name = _Object$entries$_i[0],
      entries = _Object$entries$_i[1];
    var _iterator = _createForOfIteratorHelper(entries || []),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var iface = _step.value;
        if (iface.family !== "IPv4" || iface.internal) continue;
        if (!isPrivateIpv4(iface.address)) continue;
        if (seen.has(iface.address)) continue;
        seen.add(iface.address);
        var score = 0;
        if (!isVirtualInterfaceName(name)) score += 100;
        if (name.toLowerCase().includes("ethernet")) score += 20;
        if (name.toLowerCase().includes("wi-fi") || name.toLowerCase().includes("wifi")) score += 20;
        candidates.push({
          name: name,
          ip: iface.address,
          score: score
        });
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
  }
  candidates.sort(function (a, b) {
    return b.score - a.score;
  });
  return candidates;
}
function buildListenIp(ip, announcedIp) {
  var value = {
    ip: ip
  };
  if (announcedIp) {
    value.announcedIp = announcedIp;
  }
  return value;
}
function resolveListenIps() {
  var configuredListenIp = String(process.env.LISTEN_IP || "").trim();
  var publicIp = String(process.env.PUBLIC_IP || "").trim();
  var includePrivateCandidates = String(process.env.RTC_INCLUDE_PRIVATE_CANDIDATES || "").toLowerCase() === "true";
  if (configuredListenIp) {
    return [buildListenIp(configuredListenIp, publicIp || undefined)];
  }
  if (publicIp) {
    return [buildListenIp("0.0.0.0", publicIp)];
  }

  // Local default: keep loopback first so same-machine tabs always work.
  var listenIps = [buildListenIp("127.0.0.1")];
  if (includePrivateCandidates) {
    var _iterator2 = _createForOfIteratorHelper(getLocalIpCandidates()),
      _step2;
    try {
      var _loop = function _loop() {
        var candidate = _step2.value;
        if (!listenIps.some(function (entry) {
          return entry.ip === candidate.ip;
        })) {
          listenIps.push(buildListenIp(candidate.ip));
        }
      };
      for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
        _loop();
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
  }
  return listenIps;
}
var portRange = resolvePortRange();
var listenIps = resolveListenIps();
if (!process.env.PUBLIC_IP && !process.env.LISTEN_IP) {
  if (String(process.env.RTC_INCLUDE_PRIVATE_CANDIDATES || "").toLowerCase() === "true") {
    var candidates = getLocalIpCandidates();
    console.warn("[RTC] PUBLIC_IP/LISTEN_IP not set; using loopback + private candidates: ".concat(["127.0.0.1"].concat(_toConsumableArray(candidates.map(function (x) {
      return "".concat(x.ip, "(").concat(x.name, ")");
    }))).join(", ")));
  } else {
    console.warn("[RTC] PUBLIC_IP/LISTEN_IP not set; using loopback-only candidate 127.0.0.1 (set LISTEN_IP/PUBLIC_IP for remote access)");
  }
}
console.info("[RTC] port range:", "".concat(portRange.min, "-").concat(portRange.max), "| listen IPs:", listenIps.map(function (entry) {
  return entry.announcedIp ? "".concat(entry.ip, "(announced:").concat(entry.announcedIp, ")") : entry.ip;
}).join(", "));
module.exports = {
  rtcMinPort: portRange.min,
  rtcMaxPort: portRange.max,
  webRtcTransport: {
    listenIps: listenIps,
    enableUdp: true,
    enableTcp: true,
    preferUdp: true,
    initialAvailableOutgoingBitrate: 1000000
  }
};