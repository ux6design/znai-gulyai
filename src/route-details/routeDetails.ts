import type { ImageSourcePropType } from "react-native";

export type RouteStop = {
  id: string;
  title: string;
  status?: "warning";
  comment?: string;
};

export type RouteDetails = {
  title: string;
  locationCountLabel: string;
  duration: string;
  distance: string;
  tags: readonly string[];
  xp: string;
  description: readonly string[];
  metro: readonly string[];
  photos: readonly { id: string; source: ImageSourcePropType }[];
  stops: readonly RouteStop[];
  publicUrl?: string;
  yandexMapsUrl?: string;
};
