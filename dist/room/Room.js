"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
var log = require("../utils/logger");
var Room = /*#__PURE__*/function () {
  function Room(id, router) {
    _classCallCheck(this, Room);
    this.id = id;
    this.router = router;
    this.iceServers = [];
    this.peers = new Map();
    this.lastActiveAt = Date.now();
    this.idleTimer = null;
    this.activeSpeakerObserver = null;
    this.currentActiveSpeaker = null;

    // optional callback set by backend
    this.onActiveSpeakerChanged = null;
  }
  return _createClass(Room, [{
    key: "markActive",
    value: function markActive() {
      this.lastActiveAt = Date.now();
    }
    // Room.js
  }, {
    key: "getPeerByTransportId",
    value: function getPeerByTransportId(transportId) {
      var _iterator = _createForOfIteratorHelper(this.peers.values()),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var _peer$transports;
          var peer = _step.value;
          if ((_peer$transports = peer.transports) !== null && _peer$transports !== void 0 && _peer$transports.has(transportId)) {
            return peer;
          }
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      return null;
    }
  }, {
    key: "addPeer",
    value: function addPeer(peer) {
      if (this.peers.has(peer.id)) {
        throw new Error("Peer already exists in room");
      }
      this.peers.set(peer.id, peer);
      this.markActive();
      log.info({
        roomId: this.id,
        peerId: peer.id
      }, "peer added to room");
    }
  }, {
    key: "removePeer",
    value: function removePeer(peerId) {
      var peer = this.peers.get(peerId);
      if (!peer) return;
      peer.close();
      this.peers["delete"](peerId);
      this.markActive();
      log.info({
        roomId: this.id,
        peerId: peerId
      }, "peer removed from room");
    }
  }, {
    key: "isEmpty",
    value: function isEmpty() {
      return this.peers.size === 0;
    }
  }, {
    key: "setIceServers",
    value: function setIceServers(iceServers) {
      if (!Array.isArray(iceServers) || iceServers.length === 0) {
        log.warn({
          roomId: this.id
        }, "setIceServers called with empty list");
        return;
      }
      this.iceServers = iceServers;
      log.info({
        roomId: this.id,
        iceServersCount: iceServers.length
      }, "ICE servers set on room");
    }

    /* ---------------- Active speaker ---------------- */
  }, {
    key: "initActiveSpeakerObserver",
    value: (function () {
      var _initActiveSpeakerObserver = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
        var _this = this;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              _context.n = 1;
              return this.router.createAudioLevelObserver({
                maxEntries: 1,
                threshold: -80,
                interval: 800
              });
            case 1:
              this.activeSpeakerObserver = _context.v;
              this.activeSpeakerObserver.on("volumes", function (volumes) {
                if (!volumes.length) return;
                var producer = volumes[0].producer;
                _this.handleActiveSpeaker(producer);
              });
              this.activeSpeakerObserver.on("silence", function () {
                _this.handleSilence();
              });
              log.info({
                roomId: this.id
              }, "active speaker observer initialized");
            case 2:
              return _context.a(2);
          }
        }, _callee, this);
      }));
      function initActiveSpeakerObserver() {
        return _initActiveSpeakerObserver.apply(this, arguments);
      }
      return initActiveSpeakerObserver;
    }())
  }, {
    key: "handleActiveSpeaker",
    value: function handleActiveSpeaker(producer) {
      var _this$onActiveSpeaker;
      var peerId = this.findPeerByProducer(producer.id);
      if (!peerId) return;
      if (this.currentActiveSpeaker === peerId) return;
      this.currentActiveSpeaker = peerId;
      (_this$onActiveSpeaker = this.onActiveSpeakerChanged) === null || _this$onActiveSpeaker === void 0 || _this$onActiveSpeaker.call(this, peerId);
      log.info({
        roomId: this.id,
        peerId: peerId
      }, "active speaker changed");
    }
  }, {
    key: "handleSilence",
    value: function handleSilence() {
      var _this$onActiveSpeaker2;
      if (!this.currentActiveSpeaker) return;
      this.currentActiveSpeaker = null;
      (_this$onActiveSpeaker2 = this.onActiveSpeakerChanged) === null || _this$onActiveSpeaker2 === void 0 || _this$onActiveSpeaker2.call(this, null);
      log.info({
        roomId: this.id
      }, "active speaker silence");
    }
  }, {
    key: "findPeerByProducer",
    value: function findPeerByProducer(producerId) {
      var _iterator2 = _createForOfIteratorHelper(this.peers.entries()),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var _step2$value = _slicedToArray(_step2.value, 2),
            peerId = _step2$value[0],
            peer = _step2$value[1];
          if (peer.producers.has(producerId)) {
            return peerId;
          }
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      return null;
    }

    /* ---------------- Consume logic ---------------- */

    //  async autoConsume({ producerPeerId, producer, rtpCapabilities }) {
  }, {
    key: "autoConsume",
    value: (function () {
      var _autoConsume = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(_ref) {
        var producerPeerId, producer, _iterator3, _step3, _step3$value, peerId, peer, _peer$onNewConsumer, transport, consumerParams, _t, _t2;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.p = _context2.n) {
            case 0:
              producerPeerId = _ref.producerPeerId, producer = _ref.producer;
              _iterator3 = _createForOfIteratorHelper(this.peers.entries());
              _context2.p = 1;
              _iterator3.s();
            case 2:
              if ((_step3 = _iterator3.n()).done) {
                _context2.n = 10;
                break;
              }
              _step3$value = _slicedToArray(_step3.value, 2), peerId = _step3$value[0], peer = _step3$value[1];
              if (!(peerId === producerPeerId)) {
                _context2.n = 3;
                break;
              }
              return _context2.a(3, 9);
            case 3:
              if (!(typeof peer.onNewConsumer !== "function")) {
                _context2.n = 4;
                break;
              }
              return _context2.a(3, 9);
            case 4:
              if (peer.rtpCapabilities) {
                _context2.n = 5;
                break;
              }
              log.warn({
                peerId: peerId
              }, "skipping consume: peer has no rtpCapabilities");
              return _context2.a(3, 9);
            case 5:
              _context2.p = 5;
              transport = peer.getConsumerTransport();
              if (transport) {
                _context2.n = 6;
                break;
              }
              return _context2.a(3, 9);
            case 6:
              _context2.n = 7;
              return peer.consume(this.router, transport.id, producer, peer.rtpCapabilities);
            case 7:
              consumerParams = _context2.v;
              (_peer$onNewConsumer = peer.onNewConsumer) === null || _peer$onNewConsumer === void 0 || _peer$onNewConsumer.call(peer, consumerParams);
              _context2.n = 9;
              break;
            case 8:
              _context2.p = 8;
              _t = _context2.v;
              log.warn({
                peerId: peerId,
                producerId: producer.id,
                error: _t.message
              }, "auto-consume failed");
            case 9:
              _context2.n = 2;
              break;
            case 10:
              _context2.n = 12;
              break;
            case 11:
              _context2.p = 11;
              _t2 = _context2.v;
              _iterator3.e(_t2);
            case 12:
              _context2.p = 12;
              _iterator3.f();
              return _context2.f(12);
            case 13:
              this.markActive();
            case 14:
              return _context2.a(2);
          }
        }, _callee2, this, [[5, 8], [1, 11, 12, 13]]);
      }));
      function autoConsume(_x) {
        return _autoConsume.apply(this, arguments);
      }
      return autoConsume;
    }()
    /**
     * Late joiner consumes all existing producers in the room
     */
    //    async handleLateJoin(peer) {
    //   // 1. Create recv transport if not exists
    //   await this.transportService.createRecvTransport(peer);
    //   // 2. For EVERY existing producer in room
    //   for (const otherPeer of this.peers.values()) {
    //     if (otherPeer === peer) continue;
    //     for (const producer of otherPeer.producers.values()) {
    //       // 3. Check canConsume
    //       if (!this.router.canConsume({
    //         producerId: producer.id,
    //         rtpCapabilities: peer.rtpCapabilities
    //       })) continue;
    //       // 4. Create consumer
    //       const consumer = await peer.consumerService.create({
    //         producer
    //       });
    //       log.info("handleLateJoin called", {
    //         peerId: peer.id,
    //         producersInRoom: totalProducers
    //       });
    //       // 5. Notify client
    //       peer.socket.send(JSON.stringify({
    //         type: "new-consumer",
    //         payload: {
    //           consumerId: consumer.id,
    //           producerId: producer.id,
    //           kind: consumer.kind,
    //           rtpParameters: consumer.rtpParameters
    //         }
    //       }));
    //     }
    //   }
    // }
    /* ---------------- Room lifecycle ---------------- */
    )
  }, {
    key: "startIdleTimer",
    value: function startIdleTimer(onIdle) {
      var _this2 = this;
      var timeoutMs = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 5 * 60 * 1000;
      if (this.idleTimer) return;
      this.idleTimer = setInterval(function () {
        if (_this2.peers.size > 0) return;
        var idleFor = Date.now() - _this2.lastActiveAt;
        if (idleFor >= timeoutMs) {
          log.info({
            roomId: _this2.id
          }, "room idle timeout reached, cleaning up");
          clearInterval(_this2.idleTimer);
          onIdle(_this2.id);
        }
      }, 30000);
    }
  }, {
    key: "close",
    value: function close() {
      var _this$activeSpeakerOb;
      log.info({
        roomId: this.id
      }, "closing room");
      this.peers.forEach(function (peer) {
        return peer.close();
      });
      this.peers.clear();
      (_this$activeSpeakerOb = this.activeSpeakerObserver) === null || _this$activeSpeakerOb === void 0 || _this$activeSpeakerOb.close();
    }
  }]);
}();
module.exports = Room;