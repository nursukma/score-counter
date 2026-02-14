export const type_icons = {
  transmisi: {
    red: "/assets/icons/transmisi-red-ic.svg",
    blue: "/assets/icons/transmisi-blue-ic.svg",
    green: "/assets/icons/transmisi-green-ic.svg",
  },
  gardu_induk: {
    red: "/assets/icons/gi-red-ic.svg",
    blue: "/assets/icons/gi-blue-ic.svg",
    green: "/assets/icons/gi-green-ic.svg",
  },
  pembangkit: {
    red: "/assets/icons/pembangkit-red-ic.svg",
    blue: "/assets/icons/pembangkit-blue-ic.svg",
    green: "/assets/icons/pembangkit-green-ic.svg",
  },
  sarana_prasarana: {
    red: "/assets/icons/sarpras-red-ic.svg",
    blue: "/assets/icons/sarpras-blue-ic.svg",
    green: "/assets/icons/sarpras-green-ic.svg",
  },
  distribusi: {
    red: "/assets/icons/distribusi-red-ic.svg",
    blue: "/assets/icons/distribusi-blue-ic.svg",
    green: "/assets/icons/distribusi-green-ic.svg",
  },
  infrastruktur: {
    red: "/assets/icons/infrastruktur-red-ic.svg",
    blue: "/assets/icons/infrastruktur-blue-ic.svg",
    green: "/assets/icons/infrastruktur-green-ic.svg",
  },
} as const;

const DEFAULT_MARKER_ICON = "/assets/icons/default-marker.svg";

type ProjectTypeSlug = keyof typeof type_icons;
type MarkerColor = keyof (typeof type_icons)[ProjectTypeSlug];

const validColors = new Set<MarkerColor>(["red", "blue", "green"]);

export type ItemMapData = {
  tipe_proyek_slug?: string | null;
};

type MarkerIconOptions = {
  iconUrl: string;
  iconSize: [number, number];
  iconAnchor: [number, number];
  popupAnchor: [number, number];
  className: string;
};

type LeafletLike = {
  icon: (options: MarkerIconOptions) => unknown;
};

const isProjectTypeSlug = (slug: string): slug is ProjectTypeSlug =>
  Object.prototype.hasOwnProperty.call(type_icons, slug);

const isMarkerColor = (color: string): color is MarkerColor =>
  validColors.has(color as MarkerColor);

const resolveIconPath = (slug: string, color: string): string => {
  const normalizedColor = color.toLowerCase();

  if (!isProjectTypeSlug(slug) || !isMarkerColor(normalizedColor)) {
    return DEFAULT_MARKER_ICON;
  }

  return type_icons[slug][normalizedColor];
};

export const getMarkerStyle = (location: ItemMapData, color: string) => {
  const projectSlug = location.tipe_proyek_slug ?? "";
  const iconPath = resolveIconPath(projectSlug, color);
  const leaflet = (globalThis as { L?: LeafletLike }).L;

  if (!leaflet) {
    throw new Error("Leaflet global `L` is not available.");
  }

  return leaflet.icon({
    iconUrl: iconPath,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12],
    className: `marker-icon ${isProjectTypeSlug(projectSlug) ? projectSlug : "default"}-marker`,
  });
};
