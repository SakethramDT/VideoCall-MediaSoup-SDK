"use strict";

var _process$env$MEDIA_JW;
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
/**
 * server.js
 * Thin HTTP adapter over MediaSDK (FIXED)
 */

var express = require("express");
var cors = require("cors");
var jwt = require("jsonwebtoken");
var path = require("path");
require("dotenv").config({
  path: path.resolve(__dirname, "../.env")
});
var MediaSDK = require("./MediaSDK");
var app = express();
app.use(cors());
app.use(express.json());
var PORT = process.env.PORT || 3000;
var MEDIA_JWT_PUBLIC_KEY = (_process$env$MEDIA_JW = process.env.MEDIA_JWT_PUBLIC_KEY) === null || _process$env$MEDIA_JW === void 0 ? void 0 : _process$env$MEDIA_JW.replace(/\\n/g, "\n");
if (!MEDIA_JWT_PUBLIC_KEY) {
  console.error("❌ MEDIA_JWT_PUBLIC_KEY not set");
  process.exit(1);
}

/* =====================================================
   INIT MEDIASDK
===================================================== */

var mediaSDK = new MediaSDK();
_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
  return _regenerator().w(function (_context) {
    while (1) switch (_context.n) {
      case 0:
        _context.n = 1;
        return mediaSDK.start();
      case 1:
        console.log("✅ MediaSDK started");
      case 2:
        return _context.a(2);
    }
  }, _callee);
}))();

/* =====================================================
   AUTH
===================================================== */

function authenticate(req) {
  var auth = req.headers.authorization;
  if (!(auth !== null && auth !== void 0 && auth.startsWith("Bearer "))) {
    throw new Error("Missing Authorization");
  }
  var token = auth.slice(7);
  return jwt.verify(token, MEDIA_JWT_PUBLIC_KEY, {
    algorithms: ["RS256"]
  });
}
function handleError(res, err) {
  console.error("❌ API Error:", err.message);
  res.status(500).json({
    error: err.message
  });
}
function findPeerWithResource(resourceType, resourceId) {
  var _mediaSDK$rooms;
  var registry = (_mediaSDK$rooms = mediaSDK.rooms) === null || _mediaSDK$rooms === void 0 ? void 0 : _mediaSDK$rooms.rooms;
  if (!registry || !(registry instanceof Map)) return null;
  var _iterator = _createForOfIteratorHelper(registry.entries()),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var _step$value = _slicedToArray(_step.value, 2),
        roomId = _step$value[0],
        room = _step$value[1];
      var _iterator2 = _createForOfIteratorHelper(room.peers.values()),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var peer = _step2.value;
          var collection = peer === null || peer === void 0 ? void 0 : peer[resourceType];
          if (collection !== null && collection !== void 0 && collection.has(resourceId)) {
            return {
              roomId: roomId,
              room: room,
              peer: peer
            };
          }
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return null;
}

/* =====================================================
   RTP CAPABILITIES
===================================================== */

app.get("/rtp-capabilities", /*#__PURE__*/function () {
  var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(req, res) {
    var roomId, room, _t;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.p = _context2.n) {
        case 0:
          _context2.p = 0;
          authenticate(req);
          roomId = req.query.roomId;
          _context2.n = 1;
          return mediaSDK.getOrCreateRoom(roomId);
        case 1:
          room = _context2.v;
          res.json({
            rtpCapabilities: room.router.rtpCapabilities
          });
          _context2.n = 3;
          break;
        case 2:
          _context2.p = 2;
          _t = _context2.v;
          handleError(res, _t);
        case 3:
          return _context2.a(2);
      }
    }, _callee2, null, [[0, 2]]);
  }));
  return function (_x, _x2) {
    return _ref2.apply(this, arguments);
  };
}());

/* =====================================================
   JOIN
===================================================== */

app.post("/join", /*#__PURE__*/function () {
  var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(req, res) {
    var _req$body, roomId, peerId, iceServers, room, peer, _t2;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.p = _context3.n) {
        case 0:
          _context3.p = 0;
          authenticate(req);
          _req$body = req.body, roomId = _req$body.roomId, peerId = _req$body.peerId, iceServers = _req$body.iceServers;
          _context3.n = 1;
          return mediaSDK.getOrCreateRoom(roomId);
        case 1:
          room = _context3.v;
          if (room.peers.has(peerId)) {
            room.removePeer(peerId);
          }
          if (Array.isArray(iceServers)) {
            room.setIceServers(iceServers);
          }
          peer = mediaSDK.createPeer(peerId);
          room.addPeer(peer);
          res.json({
            joined: true
          });
          _context3.n = 3;
          break;
        case 2:
          _context3.p = 2;
          _t2 = _context3.v;
          handleError(res, _t2);
        case 3:
          return _context3.a(2);
      }
    }, _callee3, null, [[0, 2]]);
  }));
  return function (_x3, _x4) {
    return _ref3.apply(this, arguments);
  };
}());

/* =====================================================
   RTP CAPS
===================================================== */

app.post("/set-rtp-capabilities", /*#__PURE__*/function () {
  var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(req, res) {
    var _req$body2, roomId, peerId, rtpCapabilities, room, peer, _t3;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.p = _context4.n) {
        case 0:
          _context4.p = 0;
          authenticate(req);
          _req$body2 = req.body, roomId = _req$body2.roomId, peerId = _req$body2.peerId, rtpCapabilities = _req$body2.rtpCapabilities;
          _context4.n = 1;
          return mediaSDK.getOrCreateRoom(roomId);
        case 1:
          room = _context4.v;
          peer = room.peers.get(peerId);
          peer.setRtpCapabilities(rtpCapabilities);
          res.json({
            ok: true
          });
          _context4.n = 3;
          break;
        case 2:
          _context4.p = 2;
          _t3 = _context4.v;
          handleError(res, _t3);
        case 3:
          return _context4.a(2);
      }
    }, _callee4, null, [[0, 2]]);
  }));
  return function (_x5, _x6) {
    return _ref4.apply(this, arguments);
  };
}());

/* =====================================================
   TRANSPORT
===================================================== */

app.post("/create-transport", /*#__PURE__*/function () {
  var _ref5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(req, res) {
    var _req$body3, roomId, peerId, direction, room, peer, _yield$peer$createTra, params, _t4;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.p = _context5.n) {
        case 0:
          _context5.p = 0;
          authenticate(req);
          _req$body3 = req.body, roomId = _req$body3.roomId, peerId = _req$body3.peerId, direction = _req$body3.direction;
          _context5.n = 1;
          return mediaSDK.getOrCreateRoom(roomId);
        case 1:
          room = _context5.v;
          peer = room.peers.get(peerId);
          _context5.n = 2;
          return peer.createTransport(room, direction);
        case 2:
          _yield$peer$createTra = _context5.v;
          params = _yield$peer$createTra.params;
          res.json(params);
          _context5.n = 4;
          break;
        case 3:
          _context5.p = 3;
          _t4 = _context5.v;
          handleError(res, _t4);
        case 4:
          return _context5.a(2);
      }
    }, _callee5, null, [[0, 3]]);
  }));
  return function (_x7, _x8) {
    return _ref5.apply(this, arguments);
  };
}());
app.post("/connect-transport", /*#__PURE__*/function () {
  var _ref6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(req, res) {
    var _req$body4, roomId, transportId, dtlsParameters, room, peer, _t5;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.p = _context6.n) {
        case 0:
          _context6.p = 0;
          authenticate(req);
          _req$body4 = req.body, roomId = _req$body4.roomId, transportId = _req$body4.transportId, dtlsParameters = _req$body4.dtlsParameters;
          _context6.n = 1;
          return mediaSDK.getOrCreateRoom(roomId);
        case 1:
          room = _context6.v;
          peer = room.getPeerByTransportId(transportId);
          _context6.n = 2;
          return peer.connectTransport(transportId, dtlsParameters);
        case 2:
          res.json({
            ok: true
          });
          _context6.n = 4;
          break;
        case 3:
          _context6.p = 3;
          _t5 = _context6.v;
          handleError(res, _t5);
        case 4:
          return _context6.a(2);
      }
    }, _callee6, null, [[0, 3]]);
  }));
  return function (_x9, _x0) {
    return _ref6.apply(this, arguments);
  };
}());

/* =====================================================
   PRODUCE
===================================================== */

app.post("/produce", /*#__PURE__*/function () {
  var _ref7 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(req, res) {
    var _req$body5, roomId, peerId, transportId, kind, rtpParameters, room, peer, producer, _t6;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.p = _context7.n) {
        case 0:
          _context7.p = 0;
          authenticate(req);
          _req$body5 = req.body, roomId = _req$body5.roomId, peerId = _req$body5.peerId, transportId = _req$body5.transportId, kind = _req$body5.kind, rtpParameters = _req$body5.rtpParameters;
          _context7.n = 1;
          return mediaSDK.getOrCreateRoom(roomId);
        case 1:
          room = _context7.v;
          peer = room.peers.get(peerId);
          _context7.n = 2;
          return peer.produce(transportId, {
            kind: kind,
            rtpParameters: rtpParameters
          }, room);
        case 2:
          producer = _context7.v;
          producer.appData.peerId = peerId;
          res.json({
            producerId: producer.id
          });
          _context7.n = 4;
          break;
        case 3:
          _context7.p = 3;
          _t6 = _context7.v;
          handleError(res, _t6);
        case 4:
          return _context7.a(2);
      }
    }, _callee7, null, [[0, 3]]);
  }));
  return function (_x1, _x10) {
    return _ref7.apply(this, arguments);
  };
}());

/* =====================================================
   CONSUME (FIXED)
===================================================== */

app.post("/consume", /*#__PURE__*/function () {
  var _ref8 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(req, res) {
    var _req$body6, roomId, peerId, transportId, producerId, rtpCapabilities, room, peer, producer, _iterator3, _step3, p, consumerParams, _t7, _t8;
    return _regenerator().w(function (_context8) {
      while (1) switch (_context8.p = _context8.n) {
        case 0:
          _context8.p = 0;
          authenticate(req);
          _req$body6 = req.body, roomId = _req$body6.roomId, peerId = _req$body6.peerId, transportId = _req$body6.transportId, producerId = _req$body6.producerId, rtpCapabilities = _req$body6.rtpCapabilities;
          _context8.n = 1;
          return mediaSDK.getOrCreateRoom(roomId);
        case 1:
          room = _context8.v;
          peer = room.peers.get(peerId);
          _iterator3 = _createForOfIteratorHelper(room.peers.values());
          _context8.p = 2;
          _iterator3.s();
        case 3:
          if ((_step3 = _iterator3.n()).done) {
            _context8.n = 5;
            break;
          }
          p = _step3.value;
          if (!p.producers.has(producerId)) {
            _context8.n = 4;
            break;
          }
          producer = p.producers.get(producerId);
          return _context8.a(3, 5);
        case 4:
          _context8.n = 3;
          break;
        case 5:
          _context8.n = 7;
          break;
        case 6:
          _context8.p = 6;
          _t7 = _context8.v;
          _iterator3.e(_t7);
        case 7:
          _context8.p = 7;
          _iterator3.f();
          return _context8.f(7);
        case 8:
          if (producer) {
            _context8.n = 9;
            break;
          }
          throw new Error("Producer not found");
        case 9:
          _context8.n = 10;
          return peer.consume(room.router, transportId, producer, rtpCapabilities);
        case 10:
          consumerParams = _context8.v;
          res.json({
            id: consumerParams.id,
            producerId: producerId,
            kind: consumerParams.kind,
            rtpParameters: consumerParams.rtpParameters,
            appData: {
              peerId: producer.appData.peerId
            }
          });
          _context8.n = 12;
          break;
        case 11:
          _context8.p = 11;
          _t8 = _context8.v;
          handleError(res, _t8);
        case 12:
          return _context8.a(2);
      }
    }, _callee8, null, [[2, 6, 7, 8], [0, 11]]);
  }));
  return function (_x11, _x12) {
    return _ref8.apply(this, arguments);
  };
}());

/* =====================================================
   RESUME CONSUMER (SAFE)
===================================================== */

app.post("/resume-consumer", /*#__PURE__*/function () {
  var _ref9 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(req, res) {
    var _req$body7, roomId, peerId, consumerId, room, peer, consumer, _t9;
    return _regenerator().w(function (_context9) {
      while (1) switch (_context9.p = _context9.n) {
        case 0:
          _context9.p = 0;
          _req$body7 = req.body, roomId = _req$body7.roomId, peerId = _req$body7.peerId, consumerId = _req$body7.consumerId;
          _context9.n = 1;
          return mediaSDK.getRoom(roomId);
        case 1:
          room = _context9.v;
          peer = room === null || room === void 0 ? void 0 : room.peers.get(peerId);
          consumer = peer === null || peer === void 0 ? void 0 : peer.consumers.get(consumerId);
          if (!(consumer && !consumer.closed && consumer.paused)) {
            _context9.n = 2;
            break;
          }
          _context9.n = 2;
          return consumer.resume();
        case 2:
          res.json({
            ok: true
          });
          _context9.n = 4;
          break;
        case 3:
          _context9.p = 3;
          _t9 = _context9.v;
          res.json({
            ok: true
          });
        case 4:
          return _context9.a(2);
      }
    }, _callee9, null, [[0, 3]]);
  }));
  return function (_x13, _x14) {
    return _ref9.apply(this, arguments);
  };
}());

/* =====================================================
   CLEANUP RESOURCE ENDPOINTS
===================================================== */

app.post("/close-consumer", /*#__PURE__*/function () {
  var _ref0 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(req, res) {
    var _holder$peer, consumerId, holder, consumer;
    return _regenerator().w(function (_context0) {
      while (1) switch (_context0.n) {
        case 0:
          try {
            consumerId = req.body.consumerId;
            holder = findPeerWithResource("consumers", consumerId);
            consumer = holder === null || holder === void 0 || (_holder$peer = holder.peer) === null || _holder$peer === void 0 || (_holder$peer = _holder$peer.consumers) === null || _holder$peer === void 0 ? void 0 : _holder$peer.get(consumerId);
            if (consumer && !consumer.closed) {
              consumer.close();
            }
            res.json({
              ok: true
            });
          } catch (_unused2) {
            res.json({
              ok: true
            });
          }
        case 1:
          return _context0.a(2);
      }
    }, _callee0);
  }));
  return function (_x15, _x16) {
    return _ref0.apply(this, arguments);
  };
}());
app.post("/close-producer", /*#__PURE__*/function () {
  var _ref1 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(req, res) {
    var _holder$peer2, producerId, holder, producer;
    return _regenerator().w(function (_context1) {
      while (1) switch (_context1.n) {
        case 0:
          try {
            producerId = req.body.producerId;
            holder = findPeerWithResource("producers", producerId);
            producer = holder === null || holder === void 0 || (_holder$peer2 = holder.peer) === null || _holder$peer2 === void 0 || (_holder$peer2 = _holder$peer2.producers) === null || _holder$peer2 === void 0 ? void 0 : _holder$peer2.get(producerId);
            if (producer && !producer.closed) {
              producer.close();
            }
            res.json({
              ok: true
            });
          } catch (_unused3) {
            res.json({
              ok: true
            });
          }
        case 1:
          return _context1.a(2);
      }
    }, _callee1);
  }));
  return function (_x17, _x18) {
    return _ref1.apply(this, arguments);
  };
}());
app.post("/close-transport", /*#__PURE__*/function () {
  var _ref10 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(req, res) {
    var _holder$peer3, transportId, holder, transport;
    return _regenerator().w(function (_context10) {
      while (1) switch (_context10.n) {
        case 0:
          try {
            transportId = req.body.transportId;
            holder = findPeerWithResource("transports", transportId);
            transport = holder === null || holder === void 0 || (_holder$peer3 = holder.peer) === null || _holder$peer3 === void 0 || (_holder$peer3 = _holder$peer3.transports) === null || _holder$peer3 === void 0 ? void 0 : _holder$peer3.get(transportId);
            if (transport && !transport.closed) {
              transport.close();
            }
            res.json({
              ok: true
            });
          } catch (_unused4) {
            res.json({
              ok: true
            });
          }
        case 1:
          return _context10.a(2);
      }
    }, _callee10);
  }));
  return function (_x19, _x20) {
    return _ref10.apply(this, arguments);
  };
}());

/* =====================================================
   LEAVE
===================================================== */

app.post("/leave", /*#__PURE__*/function () {
  var _ref11 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(req, res) {
    var _req$body8, roomId, peerId, room, _t0;
    return _regenerator().w(function (_context11) {
      while (1) switch (_context11.p = _context11.n) {
        case 0:
          _context11.p = 0;
          _req$body8 = req.body, roomId = _req$body8.roomId, peerId = _req$body8.peerId;
          _context11.n = 1;
          return mediaSDK.getRoom(roomId);
        case 1:
          room = _context11.v;
          if (room !== null && room !== void 0 && room.peers.has(peerId)) {
            room.removePeer(peerId);
          }
          if (!(room !== null && room !== void 0 && room.isEmpty())) {
            _context11.n = 2;
            break;
          }
          _context11.n = 2;
          return mediaSDK.closeRoom(roomId);
        case 2:
          res.json({
            ok: true
          });
          _context11.n = 4;
          break;
        case 3:
          _context11.p = 3;
          _t0 = _context11.v;
          res.json({
            ok: true
          });
        case 4:
          return _context11.a(2);
      }
    }, _callee11, null, [[0, 3]]);
  }));
  return function (_x21, _x22) {
    return _ref11.apply(this, arguments);
  };
}());

/* =====================================================
   START
===================================================== */

app.listen(PORT, function () {
  console.log("\uD83D\uDE80 MediaSDK running on :".concat(PORT));
});