export function parseHost(host: string | null) {
  if (!host) {
    return {
      subdomain: null,
      rootDomain: "",
      fullHost: "",
    };
  }

  // remove port
  const fullHost = host.split(":")[0];

  // localhost handling
  if (fullHost.includes("localhost")) {
    const parts = fullHost.split(".");

    if (parts.length > 1) {
      return {
        subdomain: parts[0],
        rootDomain: "localhost",
        fullHost,
      };
    }

    return {
      subdomain: null,
      rootDomain: "localhost",
      fullHost,
    };
  }

  const parts = fullHost.split(".");

  if (parts.length <= 2) {
    return {
      subdomain: null,
      rootDomain: fullHost,
      fullHost,
    };
  }

  const subdomain = parts.slice(0, -2).join(".");
  const rootDomain = parts.slice(-2).join(".");

  return {
    subdomain,
    rootDomain,
    fullHost,
  };
}
