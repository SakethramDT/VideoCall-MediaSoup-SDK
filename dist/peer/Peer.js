"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
var TransportService = require("../transport/TransportService");
var ProducerService = require("../producer/ProducerService");
var ConsumerService = require("../consumer/ConsumerService");
var log = require("../utils/logger");
var Peer = /*#__PURE__*/function () {
  function Peer(id) {
    _classCallCheck(this, Peer);
    this.id = id;
    this.transports = new Map();
    this.producers = new Map();
    this.consumers = new Map();
    this.rtpCapabilities = null;
    this.transportService = new TransportService();
    this.producerService = new ProducerService();
    this.consumerService = new ConsumerService();
    this.lastActiveAt = Date.now();

    // optional callback 
    this.onNewConsumer = null;
  }
  return _createClass(Peer, [{
    key: "markActive",
    value: function markActive() {
      this.lastActiveAt = Date.now();
    }
  }, {
    key: "setRtpCapabilities",
    value: function setRtpCapabilities(rtpCapabilities) {
      this.rtpCapabilities = rtpCapabilities;
    }

    /* ---------------- Transports ---------------- */
  }, {
    key: "createTransport",
    value: (function () {
      var _createTransport = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(room) {
        var _this = this;
        var direction,
          _iterator,
          _step,
          _t$appData,
          t,
          _yield$this$transport,
          transport,
          params,
          _args = arguments,
          _t;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.p = _context.n) {
            case 0:
              direction = _args.length > 1 && _args[1] !== undefined ? _args[1] : "send";
              if (["send", "recv"].includes(direction)) {
                _context.n = 1;
                break;
              }
              throw new Error("Transport direction must be 'send' or 'recv'");
            case 1:
              _iterator = _createForOfIteratorHelper(this.transports.values());
              _context.p = 2;
              _iterator.s();
            case 3:
              if ((_step = _iterator.n()).done) {
                _context.n = 5;
                break;
              }
              t = _step.value;
              if (!(((_t$appData = t.appData) === null || _t$appData === void 0 ? void 0 : _t$appData.direction) === direction)) {
                _context.n = 4;
                break;
              }
              throw new Error("Transport for direction '".concat(direction, "' already exists"));
            case 4:
              _context.n = 3;
              break;
            case 5:
              _context.n = 7;
              break;
            case 6:
              _context.p = 6;
              _t = _context.v;
              _iterator.e(_t);
            case 7:
              _context.p = 7;
              _iterator.f();
              return _context.f(7);
            case 8:
              _context.n = 9;
              return this.transportService.create(room.router);
            case 9:
              _yield$this$transport = _context.v;
              transport = _yield$this$transport.transport;
              params = _yield$this$transport.params;
              transport.appData = {
                direction: direction
              };
              transport.on("dtlsstatechange", function (state) {
                log.info({
                  peerId: _this.id,
                  transportId: transport.id,
                  direction: direction,
                  state: state
                }, "transport DTLS state changed");
                if (state === "closed") {
                  _this.transports["delete"](transport.id);
                }
              });
              transport.on("icestatechange", function (state) {
                log.info({
                  peerId: _this.id,
                  transportId: transport.id,
                  direction: direction,
                  state: state
                }, "transport ICE state changed");
                // Keep transport on transient "disconnected" states.
                if (state === "closed") {
                  _this.transports["delete"](transport.id);
                }
              });
              transport.on("iceselectedtuplechange", function (tuple) {
                log.info({
                  peerId: _this.id,
                  transportId: transport.id,
                  direction: direction,
                  protocol: tuple === null || tuple === void 0 ? void 0 : tuple.protocol,
                  localIp: tuple === null || tuple === void 0 ? void 0 : tuple.localIp,
                  localPort: tuple === null || tuple === void 0 ? void 0 : tuple.localPort,
                  remoteIp: tuple === null || tuple === void 0 ? void 0 : tuple.remoteIp,
                  remotePort: tuple === null || tuple === void 0 ? void 0 : tuple.remotePort
                }, "transport ICE tuple selected");
              });
              this.transports.set(transport.id, transport);
              return _context.a(2, {
                transport: transport,
                params: params
              });
          }
        }, _callee, this, [[2, 6, 7, 8]]);
      }));
      function createTransport(_x) {
        return _createTransport.apply(this, arguments);
      }
      return createTransport;
    }())
  }, {
    key: "connectTransport",
    value: function () {
      var _connectTransport = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(transportId, dtlsParameters) {
        var transport;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.n) {
            case 0:
              transport = this.transports.get(transportId);
              if (transport) {
                _context2.n = 1;
                break;
              }
              throw new Error("Transport not found");
            case 1:
              _context2.n = 2;
              return this.transportService.connect(transport, dtlsParameters);
            case 2:
              this.markActive();
              log.info({
                peerId: this.id,
                transportId: transportId
              }, "transport connected");
            case 3:
              return _context2.a(2);
          }
        }, _callee2, this);
      }));
      function connectTransport(_x2, _x3) {
        return _connectTransport.apply(this, arguments);
      }
      return connectTransport;
    }()
  }, {
    key: "restartIce",
    value: function () {
      var _restartIce = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(transportId) {
        var transport, iceParameters;
        return _regenerator().w(function (_context3) {
          while (1) switch (_context3.n) {
            case 0:
              transport = this.transports.get(transportId);
              if (transport) {
                _context3.n = 1;
                break;
              }
              throw new Error("Transport not found");
            case 1:
              _context3.n = 2;
              return this.transportService.restartIce(transport);
            case 2:
              iceParameters = _context3.v;
              this.markActive();
              log.warn({
                peerId: this.id,
                transportId: transportId
              }, "ICE restart completed");
              return _context3.a(2, iceParameters);
          }
        }, _callee3, this);
      }));
      function restartIce(_x4) {
        return _restartIce.apply(this, arguments);
      }
      return restartIce;
    }() /* ---------------- Produce / Consume ---------------- */
  }, {
    key: "produce",
    value: (function () {
      var _produce = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(transportId, produceParams, room) {
        var _this2 = this;
        var transport, producer;
        return _regenerator().w(function (_context4) {
          while (1) switch (_context4.n) {
            case 0:
              transport = this.transports.get(transportId);
              if (transport) {
                _context4.n = 1;
                break;
              }
              throw new Error("Transport not found");
            case 1:
              _context4.n = 2;
              return this.producerService.create(transport, produceParams);
            case 2:
              producer = _context4.v;
              producer.on("transportclose", function () {
                _this2.producers["delete"](producer.id);
              });
              producer.on("close", function () {
                _this2.producers["delete"](producer.id);
              });
              this.producers.set(producer.id, producer);
              this.markActive();
              log.info({
                peerId: this.id,
                producerId: producer.id,
                kind: producer.kind
              }, "producer created");

              // add audio producer to active speaker observer
              if (producer.kind === "audio" && room.activeSpeakerObserver) {
                room.activeSpeakerObserver.addProducer({
                  producerId: producer.id
                });
              }
              _context4.n = 3;
              return room.autoConsume({
                producerPeerId: this.id,
                producer: producer
                // rtpCapabilities: produceParams.rtpCapabilities
              });
            case 3:
              return _context4.a(2, producer);
          }
        }, _callee4, this);
      }));
      function produce(_x5, _x6, _x7) {
        return _produce.apply(this, arguments);
      }
      return produce;
    }())
  }, {
    key: "consume",
    value: function () {
      var _consume = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(router, transportId, producer, rtpCapabilities) {
        var transport, _yield$this$consumerS, consumer, params;
        return _regenerator().w(function (_context5) {
          while (1) switch (_context5.n) {
            case 0:
              transport = this.transports.get(transportId);
              if (transport) {
                _context5.n = 1;
                break;
              }
              throw new Error("Transport not found");
            case 1:
              _context5.n = 2;
              return this.consumerService.create(router, transport, producer, rtpCapabilities);
            case 2:
              _yield$this$consumerS = _context5.v;
              consumer = _yield$this$consumerS.consumer;
              params = _yield$this$consumerS.params;
              this.consumers.set(consumer.id, consumer);
              log.info({
                peerId: this.id,
                consumerId: consumer.id,
                producerId: producer.id
              }, "consumer created");
              return _context5.a(2, params);
          }
        }, _callee5, this);
      }));
      function consume(_x8, _x9, _x0, _x1) {
        return _consume.apply(this, arguments);
      }
      return consume;
    }()
  }, {
    key: "setConsumerLayers",
    value: function () {
      var _setConsumerLayers = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(consumerId, _ref) {
        var spatialLayer, temporalLayer, consumer;
        return _regenerator().w(function (_context6) {
          while (1) switch (_context6.n) {
            case 0:
              spatialLayer = _ref.spatialLayer, temporalLayer = _ref.temporalLayer;
              consumer = this.consumers.get(consumerId);
              if (consumer) {
                _context6.n = 1;
                break;
              }
              return _context6.a(2);
            case 1:
              _context6.n = 2;
              return consumer.setPreferredLayers({
                spatialLayer: spatialLayer,
                temporalLayer: temporalLayer
              });
            case 2:
              return _context6.a(2);
          }
        }, _callee6, this);
      }));
      function setConsumerLayers(_x10, _x11) {
        return _setConsumerLayers.apply(this, arguments);
      }
      return setConsumerLayers;
    }()
  }, {
    key: "getConsumerTransport",
    value: function getConsumerTransport() {
      var _iterator2 = _createForOfIteratorHelper(this.transports.values()),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var _transport$appData;
          var transport = _step2.value;
          if (((_transport$appData = transport.appData) === null || _transport$appData === void 0 ? void 0 : _transport$appData.direction) === "recv") {
            return transport;
          }
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      return null;
    }

    /* ---------------- Cleanup ---------------- */
  }, {
    key: "close",
    value: function close() {
      log.info({
        peerId: this.id
      }, "closing peer");
      this.consumers.forEach(function (c) {
        return c.close();
      });
      this.producers.forEach(function (p) {
        return p.close();
      });
      this.transports.forEach(function (t) {
        return t.close();
      });
      this.consumers.clear();
      this.producers.clear();
      this.transports.clear();
    }
  }]);
}();
module.exports = Peer;