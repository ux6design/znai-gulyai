import { useState } from "react";
import { Button, ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { typography } from "../ui/theme";
import { RouteDetailsScreen } from "./RouteDetailsScreen";
import { routeDetailsPreviewFixtures } from "./routeDetailsPreviewFixtures";

export function RouteDetailsPreview({ onClose }: { onClose: () => void }) {
  const [selected, setSelected] = useState<
    (typeof routeDetailsPreviewFixtures)[number] | null
  >(null);

  if (selected) {
    return (
      <RouteDetailsScreen
        key={selected.id}
        route={selected.route}
        onBack={() => setSelected(null)}
      />
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.menu}>
        <Button title="Назад к пилотному экрану" onPress={onClose} />
        <Text accessibilityRole="header" style={typography.heading}>
          Тестовые маршруты
        </Text>
        {routeDetailsPreviewFixtures.map((fixture) => (
          <Button
            key={fixture.id}
            title={fixture.label}
            onPress={() => setSelected(fixture)}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  menu: { padding: 24, gap: 12 },
});
