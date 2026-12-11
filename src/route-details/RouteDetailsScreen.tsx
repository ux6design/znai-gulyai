import { SymbolView } from "expo-symbols";
import { useRef, useState } from "react";
import {
  Alert,
  Image,
  Linking,
  Pressable,
  ScrollView,
  Share,
  StatusBar,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GlassIconButton } from "../ui/GlassIconButton";
import { colors, shadows, typography } from "../ui/theme";
import type { RouteDetails } from "./routeDetails";
import { detailStyles, routeDetailsBackground } from "./routeDetailsStyles";
import { getRouteHeroHeight, RouteHero } from "./RouteHero";
import { RouteStops } from "./RouteStops";

export function RouteDetailsScreen({
  route,
  onBack,
  onStart,
  onFavoriteChange,
  isFavorite,
}: {
  route: RouteDetails;
  onBack: () => void;
  onStart?: () => void;
  onFavoriteChange?: (isFavorite: boolean) => void;
  isFavorite?: boolean;
}) {
  const { top, bottom, left, right } = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const heroWidth = width - left - right;
  const [photoBehindStatusBar, setPhotoBehindStatusBar] = useState(true);
  const [actionsHeight, setActionsHeight] = useState(54);
  const actionsBottom = Math.max(bottom, 16);
  const [localFavorite, setLocalFavorite] = useState(false);
  const favorite = isFavorite ?? localFavorite;
  const sharing = useRef(false);

  function toggleFavorite() {
    const next = !favorite;
    if (isFavorite === undefined) setLocalFavorite(next);
    onFavoriteChange?.(next);
  }

  async function shareRoute() {
    if (sharing.current) return;
    sharing.current = true;
    const description = route.description.find((paragraph) => paragraph.trim());
    const message = description
      ? `${route.title}\n\n${description.trim()}`
      : route.title;
    try {
      await Share.share(
        {
          message,
          ...(route.publicUrl ? { url: route.publicUrl } : {}),
        },
        { subject: route.title },
      );
    } catch {
      Alert.alert("Не удалось поделиться маршрутом");
    } finally {
      sharing.current = false;
    }
  }

  const mapUrl = route.yandexMapsUrl;
  const openMap = mapUrl
    ? async () => {
        try {
          await Linking.openURL(mapUrl);
        } catch {
          Alert.alert("Не удалось открыть Яндекс Карты");
        }
      }
    : undefined;

  return (
    <View style={[styles.screen, { paddingLeft: left, paddingRight: right }]}>
      <StatusBar
        barStyle={photoBehindStatusBar ? "light-content" : "dark-content"}
      />
      <ScrollView
        contentInsetAdjustmentBehavior="never"
        directionalLockEnabled
        contentContainerStyle={{ paddingBottom: actionsHeight + actionsBottom }}
        showsVerticalScrollIndicator={false}
        onScroll={({ nativeEvent }) => {
          setPhotoBehindStatusBar(
            nativeEvent.contentOffset.y <
              getRouteHeroHeight(heroWidth) - 37 - top,
          );
        }}
      >
        <RouteHero photos={route.photos} width={heroWidth} />
        <View style={styles.card}>
          <Text accessibilityRole="header" style={typography.heading}>
            {route.title}
          </Text>
          <View style={styles.facts}>
            <Text style={typography.body}>{route.locationCountLabel}</Text>
            <Text style={typography.body}>{route.duration}</Text>
            <Text style={typography.body}>{route.distance}</Text>
          </View>
          <View style={styles.tags}>
            {route.tags.map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={typography.small}>{tag}</Text>
              </View>
            ))}
          </View>
          <View style={[styles.xp, shadows.surface]}>
            <Image source={require("./assets/xp.png")} style={styles.xpIcon} />
            <Text style={[typography.body, styles.fill]}>
              За прохождение маршрута можно заработать {route.xp} XP
            </Text>
          </View>
          <Text style={typography.body}>{route.description.join("\n\n")}</Text>
          <View style={[detailStyles.block, shadows.surface]}>
            <Text accessibilityRole="header" style={typography.heading}>
              Ближайшее метро
            </Text>
            <Text style={[typography.body, detailStyles.muted]}>
              {route.metro.join("\n")}
            </Text>
          </View>
          <RouteStops stops={route.stops} />
          <Pressable
            accessibilityRole="link"
            disabled={!openMap}
            onPress={openMap}
            style={[detailStyles.block, shadows.surface, styles.map]}
          >
            <Text style={[typography.heading, styles.mapLabel]}>
              Смотреть точки на карте
            </Text>
            <Image
              source={require("./assets/external.png")}
              style={styles.mapIcon}
            />
          </Pressable>
        </View>
      </ScrollView>
      <View
        pointerEvents="box-none"
        style={[styles.topActions, { top, left: left + 20, right: right + 20 }]}
      >
        <GlassIconButton size={44} label="Назад" onPress={onBack}>
          <SymbolView
            name="chevron.left"
            weight="medium"
            resizeMode="scaleAspectFit"
            tintColor={colors.text}
            style={styles.backSymbol}
            fallback={
              <Image
                source={require("./assets/back.png")}
                style={styles.backIcon}
              />
            }
          />
        </GlassIconButton>
        <GlassIconButton size={44} label="Поделиться" onPress={shareRoute}>
          <SymbolView
            name="square.and.arrow.up"
            weight="regular"
            resizeMode="scaleAspectFit"
            tintColor={colors.text}
            style={styles.shareSymbol}
            fallback={
              <Image
                source={require("./assets/share.png")}
                style={styles.shareIcon}
              />
            }
          />
        </GlassIconButton>
      </View>
      <View
        pointerEvents="box-none"
        onLayout={({ nativeEvent }) =>
          setActionsHeight(nativeEvent.layout.height)
        }
        style={[styles.actions, { bottom: actionsBottom, left, right }]}
      >
        <Pressable
          accessibilityRole="button"
          disabled={!onStart}
          onPress={onStart}
          style={[styles.start, shadows.surface]}
        >
          <Text style={[typography.heading, styles.startLabel]}>
            Начать маршрут
          </Text>
        </Pressable>
        <GlassIconButton
          size={54}
          label="Избранное"
          selected={favorite}
          onPress={toggleFavorite}
        >
          <SymbolView
            name={favorite ? "heart.fill" : "heart"}
            weight="regular"
            resizeMode="scaleAspectFit"
            tintColor={favorite ? colors.accent : colors.text}
            style={styles.heartSymbol}
            fallback={
              <Image
                source={
                  favorite
                    ? require("./assets/heart-chosen.png")
                    : require("./assets/heart.png")
                }
                style={styles.heartIcon}
              />
            }
          />
        </GlassIconButton>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: routeDetailsBackground },
  fill: { flex: 1 },
  card: {
    marginTop: -37,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    backgroundColor: routeDetailsBackground,
    padding: 24,
    gap: 16,
  },
  facts: { flexDirection: "row", flexWrap: "wrap", columnGap: 16, rowGap: 4 },
  tags: { flexDirection: "row", flexWrap: "wrap", gap: 4 },
  tag: {
    maxWidth: "100%",
    backgroundColor: colors.highlight,
    borderRadius: 40,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  xp: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 42,
    backgroundColor: colors.surface,
  },
  xpIcon: { width: 40, height: 40 },
  map: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  mapLabel: { maxWidth: 176, flexShrink: 1 },
  mapIcon: { width: 24, height: 24 },
  topActions: {
    position: "absolute",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  backIcon: { width: 27, height: 27 },
  shareIcon: { width: 25.5, height: 25.5 },
  backSymbol: { width: 27, height: 22.5 },
  shareSymbol: { width: 25.5, height: 23 },
  actions: {
    position: "absolute",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    gap: 16,
  },
  start: {
    flex: 1,
    minHeight: 54,
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 40,
    alignItems: "center",
    backgroundColor: colors.accent,
  },
  startLabel: { color: colors.surface, textAlign: "center" },
  heartIcon: { width: 28, height: 28 },
  heartSymbol: { width: 31.5, height: 31.5 },
});
