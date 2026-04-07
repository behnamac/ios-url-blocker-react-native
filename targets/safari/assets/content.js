function hostnameMatches(hostname, hostRule) {
  const h = hostname.toLowerCase();
  const r = hostRule.toLowerCase();
  return h === r || h.endsWith("." + r);
}

function urlMatches(href, rule) {
  if (!rule || rule.enabled === false) {
    return false;
  }
  const host = rule.host || "";
  const prefix = rule.pathPrefix || "";
  try {
    const u = new URL(href);
    if (host && !hostnameMatches(u.hostname, host)) {
      return false;
    }
    if (prefix) {
      const decodedPath = u.pathname + u.search;
      return decodedPath.startsWith(prefix) || href.startsWith(prefix);
    }
    return Boolean(host);
  } catch {
    return false;
  }
}

(async () => {
  const { rules = [] } = await browser.storage.local.get("rules");
  const href = window.location.href;
  for (let i = 0; i < rules.length; i += 1) {
    if (urlMatches(href, rules[i])) {
      document.documentElement.innerHTML = "";
      document.write(
        "<!DOCTYPE html><html><head><meta charset=\"utf-8\"/><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"/></head><body style=\"font-family:-apple-system,BlinkMacSystemFont,sans-serif;padding:2rem;background:#0f172a;color:#e2e8f0\"><h1 style=\"margin:0 0 0.5rem\">Blocked</h1><p style=\"opacity:.9;margin:0\">This URL matches a rule in URL Blocker.</p></body></html>"
      );
      window.stop();
      return;
    }
  }
})();
