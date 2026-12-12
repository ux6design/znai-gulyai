import { StyleSheet } from "react-native";

import { colors } from "../ui/theme";

export const routeDetailsBackground = "#F9F9F9";

export const detailStyles = StyleSheet.create({
  block: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    paddingHorizontal: 24,
    paddingVertical: 16,
    gap: 12,
  },
  muted: { color: colors.black60 },
});
