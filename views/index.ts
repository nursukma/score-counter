import type { ComponentType } from "react";
import HomeView from "./Home";
import ScoreView from "./Score";

/**
 * Registry view dari folder views.
 * Tambah file .tsx di folder views, import di sini, lalu tambah entry di bawah.
 */
export const viewsRegistry: Record<string, ComponentType> = {
  home: HomeView,
  score: ScoreView,
};

export const defaultViewId = "home" as const;

export type ViewId = keyof typeof viewsRegistry;
