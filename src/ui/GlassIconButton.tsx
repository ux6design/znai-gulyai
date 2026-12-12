import {
  GlassView,
  isGlassEffectAPIAvailable,
  isLiquidGlassAvailable,
} from "expo-glass-effect";
import { useEffect, useState, type ReactNode } from "react";
import { AccessibilityInfo, Pressable, StyleSheet, View } from "react-native";

import { colors, shadows } from "./theme";

export function GlassIconButton({
  size,
  label,
  children,
  onPress,
  selected,
  glassStyle = "regular",
}: {
  size: number;
  label: string;
  children: ReactNode;
  onPress?: () => void;
  selected?: boolean;
  glassStyle?: "regular" | "clear";
}) {
  const reduceTransparency = useAccessibilityPreference(
    "reduceTransparencyChanged",
    AccessibilityInfo.isReduceTransparencyEnabled,
  );
  const reduceMotion = useAccessibilityPreference(
    "reduceMotionChanged",
    AccessibilityInfo.isReduceMotionEnabled,
  );
  const useNativeGlass =
    !reduceTransparency &&
    isGlassEffectAPIAvailable() &&
    isLiquidGlassAvailable();
  const interactive = !!onPress && !reduceMotion;
  const icon = <View pointerEvents="none">{children}</View>;
  const circle = { width: size, height: size, borderRadius: size / 2 };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      disabled={!onPress}
      onPress={onPress}
      style={[styles.button, circle]}
    >
      {useNativeGlass ? (
        <GlassView
          pointerEvents={interactive ? "auto" : "none"}
          isInteractive={interactive}
          glassEffectStyle={glassStyle}
          style={[
            StyleSheet.absoluteFill,
            styles.button,
            { borderRadius: circle.borderRadius },
          ]}
        >
          {icon}
        </GlassView>
      ) : (
        <>
          <View
            pointerEvents="none"
            style={[
              StyleSheet.absoluteFill,
              shadows.floating,
              {
                borderRadius: circle.borderRadius,
                backgroundColor: reduceTransparency
                  ? colors.surface
                  : colors.translucentSurface,
              },
            ]}
          />
          {icon}
        </>
      )}
    </Pressable>
  );
}

function useAccessibilityPreference(
  event: "reduceTransparencyChanged" | "reduceMotionChanged",
  read: () => Promise<boolean>,
) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    let useInitialValue = true;
    const subscription = AccessibilityInfo.addEventListener(event, (value) => {
      useInitialValue = false;
      setEnabled(value);
    });
    void read().then((value) => {
      if (useInitialValue) setEnabled(value);
    });
    return () => {
      useInitialValue = false;
      subscription.remove();
    };
  }, [event, read]);

  return enabled;
}

const styles = StyleSheet.create({
  button: { alignItems: "center", justifyContent: "center" },
});
