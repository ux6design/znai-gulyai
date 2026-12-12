import { StyleSheet } from "react-native";

export const colors = {
  text: "#111111",
  black60: "rgba(0, 0, 0, 0.6)",
  black40: "rgba(0, 0, 0, 0.4)",
  surface: "#FFFFFF",
  translucentSurface: "#FFFFFF80",
  highlight: "#F9DFC6",
  accent: "#FF8500",
  border: "#E9E9E9",
};

export const typography = StyleSheet.create({
  heading: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "500",
    lineHeight: 22,
    letterSpacing: 0,
  },
  body: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "400",
    lineHeight: 20,
    letterSpacing: 0,
  },
  small: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 18,
    letterSpacing: 0,
  },
});

export const shadows = StyleSheet.create({
  surface: { boxShadow: "0 0 11.75px #00000014" },
  floating: { boxShadow: "0 0 23.5px #00000014" },
});
