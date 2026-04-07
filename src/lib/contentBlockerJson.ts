import type { BlockRule } from "../types/rule";

function escapeRegex(part: string): string {
  return part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Maps enabled rules to Safari Content Blocker JSON (url-filter regex).
 * @see https://developer.apple.com/documentation/safariservices/creating-a-content-blocker
 */
export function rulesToContentBlockerTriggers(rules: BlockRule[]): unknown[] {
  const out: unknown[] = [];

  for (const rule of rules) {
    if (!rule.enabled) {
      continue;
    }

    const hostEsc = escapeRegex(rule.host.toLowerCase());
    const prefix = rule.pathPrefix || "";

    let urlFilter: string;
    if (prefix) {
      const prefixEsc = escapeRegex(prefix);
      urlFilter = `^https?:\\/\\/([a-z0-9-]+\\.)?${hostEsc}${prefixEsc}`;
    } else {
      urlFilter = `^https?:\\/\\/([a-z0-9-]+\\.)?${hostEsc}([/?#].*)?$`;
    }

    out.push({
      action: { type: "block" },
      trigger: {
        "url-filter": urlFilter,
      },
    });
  }

  return out;
}
