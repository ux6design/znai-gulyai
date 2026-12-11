import { useState } from "react";
import { Image, ScrollView, StyleSheet, View } from "react-native";

import { colors } from "../ui/theme";
import type { RouteDetails } from "./routeDetails";

export function RouteHero({
  photos,
  width,
}: {
  photos: RouteDetails["photos"];
  width: number;
}) {
  const [page, setPage] = useState(0);

  return (
    <View style={[styles.hero, { height: getRouteHeroHeight(width) }]}>
      <ScrollView
        horizontal
        pagingEnabled
        directionalLockEnabled
        bounces={false}
        scrollEnabled={photos.length > 1}
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={({ nativeEvent }) => {
          setPage(Math.round(nativeEvent.contentOffset.x / width));
        }}
      >
        {photos.map((photo) => (
          <Image
            key={photo.id}
            source={photo.source}
            style={{ width, height: "100%" }}
            resizeMode="cover"
            accessibilityIgnoresInvertColors
          />
        ))}
      </ScrollView>
      {photos.length > 1 && (
        <View
          accessible
          accessibilityLabel={`Фото ${Math.min(page + 1, photos.length)} из ${photos.length}`}
          pointerEvents="none"
          style={styles.indicator}
        >
          {photos.map(({ id }, index) => (
            <View
              key={id}
              style={[
                styles.dot,
                index === Math.min(page, photos.length - 1) && styles.activeDot,
              ]}
            />
          ))}
        </View>
      )}
    </View>
  );
}

export function getRouteHeroHeight(width: number) {
  return width * (388 / 440);
}

const styles = StyleSheet.create({
  hero: { backgroundColor: colors.text },
  indicator: {
    position: "absolute",
    bottom: 59,
    alignSelf: "center",
    flexDirection: "row",
    flexWrap: "wrap",
    maxWidth: "90%",
    justifyContent: "center",
    gap: 4,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.translucentSurface,
  },
  activeDot: { backgroundColor: colors.surface },
});
