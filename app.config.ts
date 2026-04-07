import type { ExpoConfig } from "expo/config";

/**
 * Phase 2 (optional): After Apple grants entitlements, add native targets with @bacons/apple-targets, e.g.:
 * - DNS filtering: `npx create-target network-dns-proxy`
 * - Full VPN tunnel: `npx create-target network-packet-tunnel`
 * - Screen Time style: `npx create-target device-activity-monitor`
 * Then run `npx expo prebuild -p ios --clean` and wire logic in Swift.
 */

const APP_GROUP = "group.com.urlblocker.shared";

const defineConfig = (): ExpoConfig => ({
  name: "URL Blocker",
  slug: "url-blocker",
  version: "1.0.0",
  orientation: "portrait",
  icon: "./assets/icon.png",
  userInterfaceStyle: "automatic",
  newArchEnabled: true,
  splash: {
    image: "./assets/splash-icon.png",
    resizeMode: "contain",
    backgroundColor: "#0f172a",
  },
  ios: {
    supportsTablet: true,
    bundleIdentifier: "com.urlblocker.app",
    entitlements: {
      "com.apple.security.application-groups": [APP_GROUP],
    },
  },
  android: {
    adaptiveIcon: {
      foregroundImage: "./assets/adaptive-icon.png",
      backgroundColor: "#0f172a",
    },
    edgeToEdgeEnabled: true,
    package: "com.urlblocker.app",
  },
  web: {
    favicon: "./assets/favicon.png",
  },
  plugins: [
    "expo-dev-client",
    "@bacons/apple-targets",
    [
      "expo-build-properties",
      {
        ios: {
          deploymentTarget: "15.1",
        },
      },
    ],
  ],
  extra: {
    appGroupIdentifier: APP_GROUP,
  },
});

export default defineConfig;
