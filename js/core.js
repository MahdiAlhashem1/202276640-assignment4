// Pure functions: these run in both the browser and Node's test runner.
export function filterProjects(projects, state, saved = []) {
  const query = (state.query || "").trim().toLowerCase();
  const matches = projects.filter(project =>
    (!state.category || state.category === "All" || project.category === state.category) &&
    (!state.level || state.level === "All" || project.level === state.level) &&
    (!state.savedOnly || saved.includes(project.id)) &&
    (!query || [project.title, project.description, ...project.tags].join(" ").toLowerCase().includes(query))
  );
  return matches.sort((a, b) => state.sort === "az" ? a.title.localeCompare(b.title) :
    state.sort === "za" ? b.title.localeCompare(a.title) : a.rank - b.rank);
}

export function calculateSubnet(input) {
  const match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/.exec(input.trim());
  if (!match) throw new Error("Use four numbers and a prefix, for example 192.168.10.42/24.");
  const octets = match.slice(1, 5).map(Number);
  const prefix = Number(match[5]);
  if (octets.some(n => n > 255) || prefix > 32) {
    throw new Error("Each address number must be 0–255, and the prefix must be 0–32.");
  }
  if (match.slice(1).some(part => part.length > 1 && part.startsWith("0"))) {
    throw new Error("Remove leading zeros so the address and prefix are unambiguous.");
  }
  // Arithmetic avoids JavaScript's signed 32-bit bitwise edge cases at /0.
  const address = octets.reduce((total, octet) => total * 256 + octet, 0);
  const size = 2 ** (32 - prefix);
  const network = Math.floor(address / size) * size;
  const last = network + size - 1;
  const toIPv4 = number => [24, 16, 8, 0].map(shift => Math.floor(number / 2 ** shift) % 256).join(".");
  const hosts = prefix >= 31 ? size : size - 2;
  return {
    prefix, address: octets.join("."), network: toIPv4(network), last: toIPv4(last),
    mask: toIPv4(2 ** 32 - size), hosts, total: size,
    firstHost: toIPv4(prefix >= 31 ? network : network + 1),
    lastHost: toIPv4(prefix >= 31 ? last : last - 1),
    binary: octets.map(octet => octet.toString(2).padStart(8, "0")).join(""),
    note: prefix === 31 ? "A /31 is a point-to-point link: both addresses are usable (RFC 3021)." :
      prefix === 32 ? "A /32 identifies one host address; there is no separate broadcast address." :
      "For /0–/30, the network and broadcast addresses are reserved. Host counts describe addressing capacity."
  };
}

export function validateContact(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length > 80) errors.name = "Enter your name (1–80 characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()) || values.email.length > 254) errors.email = "Enter a valid email address.";
  if (values.message.trim().length < 10 || values.message.length > 3000) errors.message = "Write a message with 10–3,000 characters.";
  return errors;
}

export function safeRepositoryURL(value, username) {
  try {
    const url = new URL(value);
    const parts = url.pathname.split("/").filter(Boolean);
    if (url.protocol !== "https:" || url.hostname !== "github.com" || url.port ||
      url.username || url.password || parts.length !== 2 || parts[0].toLowerCase() !== username.toLowerCase()) return null;
    return url.href;
  } catch { return null; }
}
