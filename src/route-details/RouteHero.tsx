import { useRef, useState, type ComponentRef } from "react";
import { Image, ScrollView, StyleSheet, View } from "react-native";

import { colors } from "../ui/theme";
import type { RouteDetails } from "./routeDetails";

type RouteHeroProps = { photos: RouteDetails["photos"]; width: number };

export function RouteHero({ photos, width }: RouteHeroProps) {
  return (
    <Gallery key={`${width}:${photos.length}`} photos={photos} width={width} />
  );
}

function Gallery({ photos, width }: RouteHeroProps) {
  const [page, setPage] = useState(0);
  const scrollView = useRef<ComponentRef<typeof ScrollView>>(null);
  const count = photos.length;
  const loops = count > 1 && width > 0;
  const [initialOffset] = useState(() =>
    loops ? { x: width, y: 0 } : undefined,
  );
  const frames = photos.map((photo) => ({ photo, key: `photo-${photo.id}` }));
  if (loops) {
    frames.unshift({ photo: photos[count - 1], key: "loop-before" });
    frames.push({ photo: photos[0], key: "loop-after" });
  }

  function returnFromLoopEdge(offset: number) {
    if (!loops) return;
    if (Math.abs(offset) < 0.5) {
      scrollView.current?.scrollTo({ x: count * width, animated: false });
    } else if (Math.abs(offset - (count + 1) * width) < 0.5) {
      scrollView.current?.scrollTo({ x: width, animated: false });
    }
  }

  return (
    <View style={[styles.hero, { height: getRouteHeroHeight(width) }]}>
      <ScrollView
        ref={scrollView}
        contentOffset={initialOffset}
        horizontal
        pagingEnabled
        directionalLockEnabled
        bounces={false}
        scrollEnabled={loops}
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={({ nativeEvent }) => {
          if (loops) {
            const index = Math.round(nativeEvent.contentOffset.x / width) - 1;
            setPage((index + count) % count);
          }
        }}
        onMomentumScrollEnd={({ nativeEvent }) =>
          returnFromLoopEdge(nativeEvent.contentOffset.x)
        }
        onScrollEndDrag={({ nativeEvent }) => {
          const offset = nativeEvent.contentOffset.x;
          const target = nativeEvent.targetContentOffset?.x ?? offset;
          if (Math.abs(offset - target) < 0.5 && !nativeEvent.velocity?.x) {
            returnFromLoopEdge(offset);
          }
        }}
      >
        {frames.map(({ photo, key }) => (
          <Image
            key={key}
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
          accessibilityLabel={`Фото ${page + 1} из ${photos.length}`}
          pointerEvents="none"
          style={styles.indicator}
        >
          {photos.map(({ id }, index) => (
            <View
              key={id}
              style={[styles.dot, index === page && styles.activeDot]}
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
