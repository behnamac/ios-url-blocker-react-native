import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Linking,
  Pressable,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

import { parseUserUrlInput } from "./src/lib/parseUrlRule";
import { loadRules, persistRules } from "./src/lib/rulesRepository";
import type { BlockRule } from "./src/types/rule";

function newRuleId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

export default function App() {
  const [rules, setRules] = useState<BlockRule[]>([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const next = await loadRules();
      setRules(next);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const commitRules = async (next: BlockRule[]) => {
    setSaving(true);
    setError(null);
    try {
      setRules(next);
      await persistRules(next);
    } catch {
      setError("Could not save rules.");
    } finally {
      setSaving(false);
    }
  };

  const onAdd = async () => {
    setError(null);
    try {
      const { host, pathPrefix } = parseUserUrlInput(input);
      const next: BlockRule = {
        id: newRuleId(),
        enabled: true,
        host,
        pathPrefix,
        label: input.trim().slice(0, 120),
        createdAt: new Date().toISOString(),
      };
      await commitRules([next, ...rules]);
      setInput("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invalid URL.");
    }
  };

  const onToggle = async (id: string, enabled: boolean) => {
    const next = rules.map((r) => (r.id === id ? { ...r, enabled } : r));
    await commitRules(next);
  };

  const onDelete = async (id: string) => {
    await commitRules(rules.filter((r) => r.id !== id));
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 bg-slate-950">
        <StatusBar style="light" />
        <View className="flex-1 px-4 pt-2">
          <Text className="text-2xl font-semibold text-slate-100">URL Blocker</Text>
          <Text className="mt-1 text-sm text-slate-400">
            Block specific sites in Safari using the Content Blocker and extension (iOS).
          </Text>

          <View className="mt-6 rounded-xl border border-slate-700 bg-slate-900 p-3">
            <Text className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">
              Add URL or channel link
            </Text>
            <TextInput
              className="rounded-lg border border-slate-600 bg-slate-950 px-3 py-3 text-base text-slate-100"
              placeholder="https://www.youtube.com/@channel"
              placeholderTextColor="#64748b"
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="url"
              value={input}
              onChangeText={setInput}
            />
            {error ? <Text className="mt-2 text-sm text-red-400">{error}</Text> : null}
            <Pressable
              className="mt-3 items-center rounded-lg bg-cyan-600 py-3 active:opacity-80"
              onPress={() => void onAdd()}
              disabled={saving}
            >
              <Text className="text-base font-semibold text-white">Add to block list</Text>
            </Pressable>
          </View>

          <View className="mt-6 rounded-xl border border-slate-700 bg-slate-900 p-4">
            <Text className="text-sm font-semibold text-slate-200">Safari setup</Text>
            <Text className="mt-2 text-sm leading-5 text-slate-400">
              1. Build and run this app on a device or simulator{"\n"}
              2. Open Settings → Safari → Extensions{"\n"}
              3. Enable &quot;URL Blocker&quot; and the Content Blocker if listed separately{"\n"}
              4. Return here after you change rules so Safari can reload (pull to refresh list)
            </Text>
            <Pressable
              className="mt-3 self-start rounded-lg bg-slate-800 px-4 py-2 active:opacity-80"
              onPress={() => void Linking.openSettings()}
            >
              <Text className="text-sm font-medium text-cyan-400">Open iOS Settings</Text>
            </Pressable>
          </View>

          <Text className="mb-2 mt-8 text-xs font-medium uppercase tracking-wide text-slate-500">
            Block list ({rules.length})
          </Text>

          {loading ? (
            <View className="mt-4 items-center">
              <ActivityIndicator color="#22d3ee" />
            </View>
          ) : (
            <FlatList
              data={rules}
              keyExtractor={(item) => item.id}
              refreshing={saving}
              onRefresh={() => void refresh()}
              ListEmptyComponent={
                <Text className="py-8 text-center text-slate-500">No rules yet.</Text>
              }
              renderItem={({ item }) => (
                <View className="mb-3 flex-row items-center rounded-xl border border-slate-700 bg-slate-900 px-3 py-3">
                  <View className="min-w-0 flex-1 pr-2">
                    <Text className="text-sm font-medium text-slate-100" numberOfLines={2}>
                      {item.label || `${item.host}${item.pathPrefix}`}
                    </Text>
                    <Text className="mt-1 text-xs text-slate-500" numberOfLines={2}>
                      {item.host}
                      {item.pathPrefix}
                    </Text>
                  </View>
                  <Switch
                    value={item.enabled}
                    onValueChange={(v) => void onToggle(item.id, v)}
                    trackColor={{ false: "#334155", true: "#0891b2" }}
                  />
                  <Pressable
                    className="ml-2 rounded-md bg-red-950 px-2 py-2 active:opacity-80"
                    onPress={() => void onDelete(item.id)}
                    accessibilityLabel="Delete rule"
                  >
                    <Text className="text-xs font-semibold text-red-300">Delete</Text>
                  </Pressable>
                </View>
              )}
            />
          )}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
