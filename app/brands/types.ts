export type BrandId =
  | "default"
  | "brandie"
  | "cappay"
  | "drdigital"
  | "zinpay"
  | "vral";

export type PaymentMethodId =
  | "card"
  | "ach"
  | "blitzpay"
  | "crypto"
  | "google_pay";

export interface PaymentMethodMeta {
  id: PaymentMethodId;
  label: string;
  description: string;
}

export interface BrandTheme {
  primary: string;
  onPrimary: string;
  primaryHover: string;
  primaryContainer: string;
  onPrimaryContainer: string;
  secondary: string;
  surfaceCanvas: string;
  surfaceContainer: string;
  surfaceContainerHigh: string;
  onSurfaceVariant: string;
  outline: string;
  outlineVariant: string;
}

export interface BrandUiConfig {
  showLogo: boolean;
  showBrandTitleInDocument: boolean;
  allowBackToPaymentMethods: boolean;
  showDescriptorNotice: boolean;
}

export interface BrandAuthConfig {
  allowSignup: boolean;
  allowPasswordReset: boolean;
  enableProfileDashboard: boolean;
}

export interface BrandSecurityConfig {
  enableFingerprint: boolean;
}

export interface BrandCheckoutConfig {
  coinflowRetryBehavior: "open_new_tab" | "reload";
}

export interface BrandAssets {
  logoUrl: string;
  faviconUrl: string;
}

export interface BrandConfig {
  id: BrandId;
  name: string;
  tagline: string;
  domain: string;
  url: string;
  domains: readonly string[];
  assets: BrandAssets;
  enabledPaymentMethods: readonly PaymentMethodId[];
  ui: BrandUiConfig;
  auth: BrandAuthConfig;
  security: BrandSecurityConfig;
  checkout: BrandCheckoutConfig;
  theme: BrandTheme;
}
