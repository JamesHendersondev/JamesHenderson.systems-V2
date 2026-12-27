import { createHmac } from "node:crypto";
import { getServerEnv } from "@/server/env";
import { AppError } from "@/server/errors";

const IPV4_REGEX = /^(?:\d{1,3}\.){3}\d{1,3}$/;

const truncateIpv4 = (ip: string): string | null => {
  if (!IPV4_REGEX.test(ip)) {
    return null;
  }
  const parts = ip.split(".").map((segment) => Number(segment));
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
    return null;
  }
  return `${parts[0]}.${parts[1]}.${parts[2]}.0/24`;
};

const expandIpv6 = (ip: string): string[] | null => {
  const withoutZone = ip.split("%")[0]?.toLowerCase() ?? "";
  if (!withoutZone.includes(":")) {
    return null;
  }

  const mappedMatch = /^::ffff:(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})$/.exec(withoutZone);
  if (mappedMatch?.[1] !== undefined) {
    const v4 = truncateIpv4(mappedMatch[1]);
    return v4 !== null ? [v4] : null;
  }

  const halves = withoutZone.split("::");
  if (halves.length > 2) {
    return null;
  }

  const left = halves[0] ? halves[0].split(":").filter(Boolean) : [];
  const right = halves[1] ? halves[1].split(":").filter(Boolean) : [];
  const missing = 8 - (left.length + right.length);
  if ((halves.length === 1 && missing !== 0) || (halves.length === 2 && missing < 0)) {
    return null;
  }

  const full = [...left, ...Array.from({ length: Math.max(missing, 0) }, () => "0"), ...right];
  if (full.length !== 8 || full.some((group) => !/^[0-9a-f]{1,4}$/.test(group))) {
    return null;
  }
  return full.map((group) => group.padStart(4, "0"));
};

export const extractClientIp = (request: Request): string => {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) {
    return cfIp;
  }
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (forwarded) {
    return forwarded;
  }
  return "unknown";
};

export const truncateIpToSubnet = (rawIp: string): string => {
  const trimmed = rawIp.trim();
  const ipv4Subnet = truncateIpv4(trimmed);
  if (ipv4Subnet !== null) {
    return ipv4Subnet;
  }

  const expanded = expandIpv6(trimmed);
  if (expanded === null) {
    return "unknown";
  }
  if (expanded.length === 1 && expanded[0] !== undefined) {
    return expanded[0];
  }
  return `${expanded[0]}:${expanded[1]}:${expanded[2]}::/48`;
};

export const hashClientSubnet = (rawIp: string, explicitPepper?: string): string => {
  const pepper =
    explicitPepper !== undefined ? explicitPepper.trim() : getServerEnv().IP_HASH_PEPPER;
  if (!pepper) {
    throw new AppError("IP_HASH_PEPPER is not configured", {
      status: 500,
      code: "IP_PEPPER_MISSING",
      publicDetail: "Server configuration is incomplete.",
    });
  }
  const subnet = truncateIpToSubnet(rawIp);
  return createHmac("sha256", pepper).update(subnet).digest("hex");
};
