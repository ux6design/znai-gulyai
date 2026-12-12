import { useState } from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";

import { keepShortWordsTogether } from "../ui/nonbreakingWords";
import { colors, shadows, typography } from "../ui/theme";
import type { RouteStop } from "./routeDetails";
import { detailStyles } from "./routeDetailsStyles";

const markerDiameter = 10;
const lineStart = markerDiameter / 2;
const minimumLineLength = 20;

export function RouteStops({ stops }: { stops: readonly RouteStop[] }) {
  const [expanded, setExpanded] = useState(false);
  const { fontScale } = useWindowDimensions();
  const markerTop = Math.max(
    0,
    (typography.body.lineHeight * fontScale - markerDiameter) / 2,
  );
  const last = stops.at(-1);
  const visibleStops =
    expanded || stops.length <= 2 || !last ? stops : [stops[0], null, last];

  return (
    <View
      style={[
        detailStyles.block,
        expanded ? [shadows.floating, styles.expandedBlock] : shadows.surface,
      ]}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded }}
        onPress={() => setExpanded((current) => !current)}
        hitSlop={8}
        style={styles.header}
      >
        <Text style={[typography.heading, styles.headingText]}>
          Точки маршрута
        </Text>
        <Image
          source={
            expanded
              ? require("./assets/collapse.png")
              : require("./assets/expand.png")
          }
          style={[styles.icon, !expanded && styles.rotateChevron]}
        />
      </Pressable>
      <View>
        {visibleStops.map((stop, index) => {
          const hasNext = index < visibleStops.length - 1;
          const showLine = expanded && hasNext;
          const isEndpoint = index === 0 || !hasNext;
          const endpointStyle = isEndpoint
            ? styles.endpoint
            : styles.intermediate;
          return (
            <View
              key={stop?.id ?? "hidden-stops"}
              style={[
                styles.row,
                hasNext &&
                  (expanded ? styles.rowSpacing : styles.summarySpacing),
              ]}
            >
              <View style={[styles.markerColumn, { marginTop: markerTop }]}>
                {showLine && <View style={styles.line} />}
                {stop && (
                  <View
                    style={[
                      styles.marker,
                      expanded && endpointStyle,
                      expanded && stop.status === "warning" && styles.warning,
                    ]}
                  />
                )}
              </View>
              <View style={styles.textColumn}>
                <Text
                  style={[typography.body, !expanded && detailStyles.muted]}
                >
                  {keepShortWordsTogether(stop?.title ?? "...")}
                </Text>
                {!!stop?.comment && (
                  <Text
                    style={[
                      typography.small,
                      detailStyles.muted,
                      styles.comment,
                    ]}
                  >
                    {keepShortWordsTogether(stop.comment)}
                  </Text>
                )}
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  expandedBlock: { borderRadius: 25 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 24,
    gap: 10,
  },
  headingText: { flex: 1 },
  icon: { width: 24, height: 24 },
  rotateChevron: { transform: [{ rotate: "-90deg" }] },
  row: { flexDirection: "row", alignItems: "stretch", gap: 8 },
  rowSpacing: { marginBottom: 12 },
  summarySpacing: { marginBottom: 4 },
  comment: { marginTop: -1 },
  textColumn: { flex: 1 },
  markerColumn: { width: markerDiameter, alignItems: "center" },
  marker: {
    width: markerDiameter,
    height: markerDiameter,
    borderRadius: markerDiameter / 2,
    backgroundColor: colors.black40,
  },
  endpoint: { backgroundColor: colors.accent },
  intermediate: { backgroundColor: colors.border },
  warning: { backgroundColor: colors.highlight },
  line: {
    position: "absolute",
    top: lineStart,
    bottom: 0,
    minHeight: minimumLineLength,
    width: 2,
    borderRadius: 1,
    backgroundColor: colors.border,
  },
});
