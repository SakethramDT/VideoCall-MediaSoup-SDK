const os = require("os");

const REQUIRED_RTC_MIN_PORT = 49150;
const REQUIRED_RTC_MAX_PORT = 65500;

function parsePortInRequiredRange(rawValue, fallback, envName) {
  if (rawValue === undefined || rawValue === null || rawValue === "") {
    return fallback;
  }

  const parsed = Number(rawValue);
  if (!Number.isInteger(parsed)) {
    console.warn(
      `[RTC] ${envName}=${rawValue} is not an integer; using ${fallback}`
    );
    return fallback;
  }

  if (parsed < REQUIRED_RTC_MIN_PORT || parsed > REQUIRED_RTC_MAX_PORT) {
    console.warn(
      `[RTC] ${envName}=${parsed} is outside required range ${REQUIRED_RTC_MIN_PORT}-${REQUIRED_RTC_MAX_PORT}; using ${fallback}`
    );
    return fallback;
  }

  return parsed;
}

function resolvePortRange() {
  const minPort = parsePortInRequiredRange(
    process.env.RTC_MIN_PORT,
    REQUIRED_RTC_MIN_PORT,
    "RTC_MIN_PORT"
  );
  const maxPort = parsePortInRequiredRange(
    process.env.RTC_MAX_PORT,
    REQUIRED_RTC_MAX_PORT,
    "RTC_MAX_PORT"
  );

  if (minPort > maxPort) {
    console.warn(
      `[RTC] Invalid range RTC_MIN_PORT=${minPort} > RTC_MAX_PORT=${maxPort}; using required range ${REQUIRED_RTC_MIN_PORT}-${REQUIRED_RTC_MAX_PORT}`
    );
    return {
      min: REQUIRED_RTC_MIN_PORT,
      max: REQUIRED_RTC_MAX_PORT,
    };
  }

  return { min: minPort, max: maxPort };
}

function isPrivateIpv4(ip) {
  if (ip.startsWith("10.")) return true;
  if (ip.startsWith("192.168.")) return true;
  if (ip.startsWith("172.")) {
    const second = Number(ip.split(".")[1]);
    return second >= 16 && second <= 31;
  }
  return false;
}

function isLoopbackIpv4(ip) {
  return ip === "127.0.0.1";
}

function isVirtualInterfaceName(name) {
  const n = String(name || "").toLowerCase();
  return (
    n.includes("vethernet") ||
    n.includes("virtual") ||
    n.includes("vmware") ||
    n.includes("hyper-v") ||
    n.includes("docker") ||
    n.includes("wsl") ||
    n.includes("loopback")
  );
}

function getLocalIpCandidates() {
  const interfaces = os.networkInterfaces();
  const candidates = [];
  const seen = new Set();

  for (const [name, entries] of Object.entries(interfaces)) {
    for (const iface of entries || []) {
      if (iface.family !== "IPv4" || iface.internal) continue;
      if (!isPrivateIpv4(iface.address)) continue;
      if (seen.has(iface.address)) continue;
      seen.add(iface.address);

      let score = 0;
      if (!isVirtualInterfaceName(name)) score += 100;
      if (name.toLowerCase().includes("ethernet")) score += 20;
      if (name.toLowerCase().includes("wi-fi") || name.toLowerCase().includes("wifi")) score += 20;

      candidates.push({
        name,
        ip: iface.address,
        score,
      });
    }
  }

  candidates.sort((a, b) => b.score - a.score);
  return candidates;
}

function buildListenIp(ip, announcedIp) {
  const value = { ip };
  if (announcedIp) {
    value.announcedIp = announcedIp;
  }
  return value;
}

function addUniqueListenIp(target, ip, announcedIp) {
  if (target.some((entry) => entry.ip === ip)) {
    return;
  }
  target.push(buildListenIp(ip, announcedIp));
}

function resolvePrimaryListenIp(configuredListenIp, publicIp) {
  if (!configuredListenIp) {
    return publicIp ? "0.0.0.0" : "127.0.0.1";
  }

  if (publicIp) {
    if (isLoopbackIpv4(configuredListenIp)) {
      console.warn(
        `[RTC] LISTEN_IP=${configuredListenIp} with PUBLIC_IP=${publicIp} cannot accept remote traffic; using 0.0.0.0 with announced public IP`
      );
      return "0.0.0.0";
    }

    if (configuredListenIp === publicIp) {
      console.warn(
        `[RTC] LISTEN_IP matches PUBLIC_IP (${publicIp}); using 0.0.0.0 with announced public IP for broader compatibility`
      );
      return "0.0.0.0";
    }
  }

  return configuredListenIp;
}

function resolveListenIps() {
  const configuredListenIp = String(process.env.LISTEN_IP || "").trim();
  const publicIp = String(process.env.PUBLIC_IP || "").trim();
  const includePrivateCandidates =
    String(process.env.RTC_INCLUDE_PRIVATE_CANDIDATES || "").toLowerCase() ===
    "true";

  const primaryListenIp = resolvePrimaryListenIp(configuredListenIp, publicIp);
  const listenIps = [buildListenIp(primaryListenIp, publicIp || undefined)];

  // Keep same-host testing functional even when a public announced IP is configured.
  if (publicIp) {
    addUniqueListenIp(listenIps, "127.0.0.1");
  }

  if (includePrivateCandidates) {
    for (const candidate of getLocalIpCandidates()) {
      addUniqueListenIp(listenIps, candidate.ip);
    }
  }

  return listenIps;
}

const portRange = resolvePortRange();
const listenIps = resolveListenIps();

if (!process.env.PUBLIC_IP && !process.env.LISTEN_IP) {
  if (String(process.env.RTC_INCLUDE_PRIVATE_CANDIDATES || "").toLowerCase() === "true") {
    const candidates = getLocalIpCandidates();
    console.warn(
      `[RTC] PUBLIC_IP/LISTEN_IP not set; using loopback + private candidates: ${[
        "127.0.0.1",
        ...candidates.map((x) => `${x.ip}(${x.name})`),
      ].join(", ")}`
    );
  } else {
    console.warn(
      "[RTC] PUBLIC_IP/LISTEN_IP not set; using loopback-only candidate 127.0.0.1 (set LISTEN_IP/PUBLIC_IP for remote access)"
    );
  }
}

console.info(
  "[RTC] port range:",
  `${portRange.min}-${portRange.max}`,
  "| listen IPs:",
  listenIps
    .map((entry) =>
      entry.announcedIp
        ? `${entry.ip}(announced:${entry.announcedIp})`
        : entry.ip
    )
    .join(", ")
);

module.exports = {
  rtcMinPort: portRange.min,
  rtcMaxPort: portRange.max,
  webRtcTransport: {
    listenIps,
    enableUdp: true,
    enableTcp: true,
    preferUdp: true,
    initialAvailableOutgoingBitrate: 1_000_000,
  },
};
