import {
  ALL_BRANDS,
  DEFAULT_BRAND_ID,
  getBrandById,
  isBrandId,
} from "./registry";
import type { BrandConfig } from "./types";

function normalizeHost(rawHost: string | null): string | null {
  if (!rawHost) return null;
  // Take first value if X-Forwarded-Host is a comma-separated list, strip port
  const first = rawHost.split(",")[0]?.trim().toLowerCase();
  if (!first) return null;
  return first.replace(/:\d+$/, "");
}

/**
 * Resolves the active white-label brand on the server from the incoming request.
 *
 * Precedence:
 * 1. `?brand=<id>` query parameter (for multi-brand preview & QA)
 * 2. `BRAND_ID` environment variable (for single-tenant deployments)
 * 3. `X-Forwarded-Host` / `Host` header matched against registered domains
 * 4. `DEFAULT_BRAND_ID` fallback
 */
export function resolveBrandFromRequest(request: Request): BrandConfig {
  const url = new URL(request.url);
  const queryBrand = url.searchParams.get("brand");
  if (isBrandId(queryBrand)) {
    return getBrandById(queryBrand);
  }

  const envBrand = process.env.BRAND_ID;
  if (isBrandId(envBrand)) {
    return getBrandById(envBrand);
  }

  const host =
    normalizeHost(request.headers.get("x-forwarded-host")) ??
    normalizeHost(request.headers.get("host"));

  if (host) {
    const matched = ALL_BRANDS.find((brand) =>
      brand.domains.some((domain) => domain.toLowerCase() === host)
    );
    if (matched) {
      return matched;
    }
  }

  return getBrandById(DEFAULT_BRAND_ID);
}
