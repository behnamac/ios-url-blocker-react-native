/** @type {import('@bacons/apple-targets/app.plugin').ConfigFunction} */
module.exports = (config) => ({
  type: "content-blocker",
  deploymentTarget: "15.1",
  entitlements: {
    "com.apple.security.application-groups": ["group.com.urlblocker.shared"],
  },
});
