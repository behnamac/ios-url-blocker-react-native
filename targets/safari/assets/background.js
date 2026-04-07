const APP_BUNDLE_ID = "com.urlblocker.app";

async function pullRules() {
  try {
    const res = await browser.runtime.sendNativeMessage(APP_BUNDLE_ID, {
      command: "getRules",
    });
    const json = res && res.rulesJson;
    if (typeof json === "string") {
      const parsed = JSON.parse(json);
      await browser.storage.local.set({ rules: Array.isArray(parsed) ? parsed : [] });
    }
  } catch (e) {
    console.warn("[URL Blocker] pullRules", e);
  }
}

browser.runtime.onInstalled.addListener(() => {
  pullRules();
});

browser.runtime.onStartup.addListener(() => {
  pullRules();
});

browser.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg && msg.type === "PULL_RULES") {
    pullRules().then(() => sendResponse({ ok: true })).catch(() => sendResponse({ ok: false }));
    return true;
  }
  return undefined;
});
