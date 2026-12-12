import { useState } from "react";
import { StyleSheet, Text, View, useWindowDimensions } from "react-native";

import { keepShortWordsTogether } from "../ui/nonbreakingWords";
import { colors, typography } from "../ui/theme";

const tagGap = 4;
type Tag = { label: string; index: number };

export function RouteTags({ tags }: { tags: readonly string[] }) {
  const [width, setWidth] = useState(0);
  const { fontScale } = useWindowDimensions();

  return (
    <View onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}>
      <TagRows key={`${width}:${fontScale}`} tags={tags} width={width} />
    </View>
  );
}

function TagRows({ tags, width }: { tags: readonly string[]; width: number }) {
  const [widths, setWidths] = useState(() => new Map<string, number>());
  const items = tags.map((label, index) => ({ label, index }));
  const measured = width > 0 && tags.every((tag) => widths.has(tag));
  const rows = measured ? packRows(items, widths, width) : [items];

  function recordWidth(label: string, measuredWidth: number) {
    setWidths((previous) => {
      if ((previous.get(label) ?? -1) >= measuredWidth) return previous;
      return new Map(previous).set(label, measuredWidth);
    });
  }

  return (
    <View style={styles.rows}>
      {rows.map((row) => (
        <View key={row.map(({ index }) => index).join(",")} style={styles.row}>
          {row.map(({ label, index }) => (
            <View
              key={index}
              style={styles.tag}
              onLayout={({ nativeEvent }) =>
                recordWidth(label, nativeEvent.layout.width)
              }
            >
              <Text style={typography.small}>
                {keepShortWordsTogether(label)}
              </Text>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

function packRows(
  tags: readonly Tag[],
  widths: ReadonlyMap<string, number>,
  width: number,
): Tag[][] {
  const sorted = tags
    .map((tag) => ({ ...tag, width: widths.get(tag.label) ?? width }))
    .sort((a, b) => b.width - a.width);
  const rows: { tags: Tag[]; used: number }[] = [];

  for (const tag of sorted) {
    const nextWidth = tag.width + tagGap;
    let bestRow: (typeof rows)[number] | undefined;
    for (const row of rows) {
      if (
        row.used + nextWidth <= width &&
        (!bestRow || row.used > bestRow.used)
      ) {
        bestRow = row;
      }
    }

    if (bestRow) {
      bestRow.tags.push(tag);
      bestRow.used += nextWidth;
    } else {
      rows.push({ tags: [tag], used: tag.width });
    }
  }

  return rows.sort((a, b) => b.used - a.used).map((row) => row.tags);
}

const styles = StyleSheet.create({
  rows: { gap: tagGap },
  row: { flexDirection: "row", flexWrap: "wrap", gap: tagGap },
  tag: {
    maxWidth: "100%",
    backgroundColor: colors.highlight,
    borderRadius: 40,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
});
