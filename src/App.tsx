import { SQLiteProvider, useSQLiteContext } from "expo-sqlite";
import { useState } from "react";
import { Button, Platform, StyleSheet, Text } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import pilot from "./pilot-route.json";
import { demoRouteDetails } from "./route-details/demoRouteDetails";
import { RouteDetailsScreen } from "./route-details/RouteDetailsScreen";
import { parseRouteSnapshot } from "./route-snapshot";
import { loadRoute, migrate, saveRoute } from "./route-storage";

const route = parseRouteSnapshot(pilot);

function PilotRoute() {
  const db = useSQLiteContext();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleRoute(save: boolean) {
    setBusy(true);
    try {
      if (save) {
        await saveRoute(db, route);
        setMessage("Маршрут сохранён");
      } else {
        const saved = await loadRoute(db, route);
        setMessage(
          saved
            ? `${saved.title} · версия ${saved.version}`
            : "Маршрут не сохранён",
        );
      }
    } catch {
      setMessage("Не удалось открыть хранилище маршрутов");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Text accessibilityRole="header" style={styles.title}>
        Знай-гуляй
      </Text>
      <Button
        title="Сохранить пилотный маршрут"
        disabled={busy}
        onPress={() => handleRoute(true)}
      />
      <Button
        title="Открыть сохранённый маршрут"
        disabled={busy}
        onPress={() => handleRoute(false)}
      />
      <Text>{message}</Text>
    </>
  );
}

export default function App() {
  const [storageFailed, setStorageFailed] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const canPreview = __DEV__ && Platform.OS === "ios";

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.screen, previewOpen && styles.hidden]}>
        {storageFailed ? (
          <Text>Не удалось открыть хранилище маршрутов</Text>
        ) : (
          <SQLiteProvider
            databaseName="routes.db"
            onInit={migrate}
            onError={() => setStorageFailed(true)}
          >
            <PilotRoute />
          </SQLiteProvider>
        )}
        {canPreview && (
          <Button
            title="Предпросмотр карточки маршрута"
            onPress={() => setPreviewOpen(true)}
          />
        )}
      </SafeAreaView>
      {canPreview && previewOpen && (
        <RouteDetailsScreen
          route={demoRouteDetails}
          onBack={() => setPreviewOpen(false)}
        />
      )}
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: "center", padding: 24, gap: 12 },
  hidden: { display: "none" },
  title: { fontSize: 28, fontWeight: "700" },
});
