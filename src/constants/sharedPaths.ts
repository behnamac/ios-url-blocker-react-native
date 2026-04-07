/** File names inside the App Group shared container (same identifiers in Swift extensions). */
export const RULES_JSON_FILENAME = "block_rules.json";
export const CONTENT_BLOCKER_JSON_FILENAME = "blockerList.json";

/**
 * Block rules JSON schema (version 1):
 * - schemaVersion: number
 * - rules: BlockRule[]
 *
 * Each BlockRule:
 * - id: string (uuid)
 * - enabled: boolean
 * - host: string (lowercase hostname, no port)
 * - pathPrefix: string (pathname + optional search, or "" to match whole host)
 * - label: optional string (user-facing)
 * - createdAt: ISO 8601 string
 */
export const RULES_SCHEMA_VERSION = 1;
