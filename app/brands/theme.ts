import type { CSSProperties } from "react";
import type { BrandTheme } from "./types";

export type BrandCssVariables = Record<`--color-${string}`, string>;

/**
 * Maps a brand's 12 unique color tokens directly to `--color-*`
 * CSS custom properties injected on `<html>` during SSR.
 */
export function getBrandCssVariables(theme: BrandTheme): BrandCssVariables {
  return {
    "--color-primary": theme.primary,
    "--color-on-primary": theme.onPrimary,
    "--color-primary-hover": theme.primaryHover,
    "--color-primary-container": theme.primaryContainer,
    "--color-on-primary-container": theme.onPrimaryContainer,
    "--color-secondary": theme.secondary,
    "--color-surface-canvas": theme.surfaceCanvas,
    "--color-surface-container": theme.surfaceContainer,
    "--color-surface-container-high": theme.surfaceContainerHigh,
    "--color-on-surface-variant": theme.onSurfaceVariant,
    "--color-outline": theme.outline,
    "--color-outline-variant": theme.outlineVariant,
  };
}

export function getBrandStyleObject(theme: BrandTheme): CSSProperties {
  return getBrandCssVariables(theme) as CSSProperties;
}
