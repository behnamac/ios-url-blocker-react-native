/**
 * Normalizes user input into host + pathPrefix for matching and storage.
 */
export function parseUserUrlInput(raw: string): { host: string; pathPrefix: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    throw new Error("Enter a URL or hostname.");
  }

  const withScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  let url: URL;
  try {
    url = new URL(withScheme);
  } catch {
    throw new Error("Could not parse that URL.");
  }

  if (!url.hostname) {
    throw new Error("Missing hostname.");
  }

  const host = url.hostname.toLowerCase();
  const pathPlusQuery = `${url.pathname}${url.search}`;

  const pathPrefix =
    pathPlusQuery === "/" || pathPlusQuery === ""
      ? ""
      : pathPlusQuery.split("#")[0] ?? pathPlusQuery;

  return { host, pathPrefix };
}
