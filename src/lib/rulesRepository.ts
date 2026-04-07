import AsyncStorage from "@react-native-async-storage/async-storage";
import * as FileSystem from "expo-file-system";

import ExpoAppGroup from "../../modules/expo-app-group";
import {
  CONTENT_BLOCKER_JSON_FILENAME,
  RULES_JSON_FILENAME,
  RULES_SCHEMA_VERSION,
} from "../constants/sharedPaths";
import { rulesToContentBlockerTriggers } from "./contentBlockerJson";
import type { BlockRule, RulesFilePayload } from "../types/rule";

const STORAGE_KEY = "@url_blocker_rules_v1";

/** Product bundle ID suffix for the Content Blocker target (@bacons/apple-targets). */
export const IOS_CONTENT_BLOCKER_EXTENSION_ID = "com.urlblocker.app.content-blocker";

function payloadFromRules(rules: BlockRule[]): RulesFilePayload {
  return { schemaVersion: RULES_SCHEMA_VERSION, rules };
}

export async function loadRules(): Promise<BlockRule[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return [];
  }
  try {
    const data = JSON.parse(raw) as RulesFilePayload;
    if (!data.rules || !Array.isArray(data.rules)) {
      return [];
    }
    return data.rules;
  } catch {
    return [];
  }
}

export async function persistRules(rules: BlockRule[]): Promise<void> {
  const payload = payloadFromRules(rules);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(payload));

  try {
    const base = await ExpoAppGroup.getContainerPath();
    if (!base) {
      return;
    }

    const rulesPath = `${base}/${RULES_JSON_FILENAME}`;
    const blockerPath = `${base}/${CONTENT_BLOCKER_JSON_FILENAME}`;

    await FileSystem.writeAsStringAsync(rulesPath, JSON.stringify(rules));

    const blockerJson = rulesToContentBlockerTriggers(rules);
    await FileSystem.writeAsStringAsync(blockerPath, JSON.stringify(blockerJson));

    await ExpoAppGroup.reloadContentBlocker(IOS_CONTENT_BLOCKER_EXTENSION_ID);
  } catch {
    // Simulator without extension registered, or Android: ignore native sync errors.
  }
}
