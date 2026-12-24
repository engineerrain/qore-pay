import type { Route } from "./+types/home";
import { DEFAULT_BRAND_ID, getBrandById } from "@/brands/registry";
import type { BrandConfig } from "@/brands/types";

export function meta({ matches }: Route.MetaArgs) {
  const rootMatch = matches.find((m) => m.id === "root");
  const brand =
    (rootMatch?.loaderData as { brand?: BrandConfig } | undefined)?.brand ??
    getBrandById(DEFAULT_BRAND_ID);

  const title = brand.ui.showBrandTitleInDocument
    ? `${brand.name} Customer`
    : "Customer";

  return [{ title }, { name: "description", content: brand.tagline }];
}

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-surface-canvas text-on-surface"></div>
  );
}
