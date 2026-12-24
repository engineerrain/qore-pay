import type {
  BrandConfig,
  BrandId,
  PaymentMethodId,
  PaymentMethodMeta,
} from "./types";

export const DEFAULT_BRAND_ID: BrandId = "default";

/** Base CDN origin for white-label image assets (logos, favicons). */
export const CDN_BASE_URL = "https://cdn.example.com";

function cdnAssets(id: BrandId) {
  return {
    logoUrl: `${CDN_BASE_URL}/logos/${id}.png`,
    faviconUrl: `${CDN_BASE_URL}/favicons/${id}.png`,
  };
}

export const PAYMENT_METHODS: Record<PaymentMethodId, PaymentMethodMeta> = {
  card: {
    id: "card",
    label: "Pay with Card",
    description: "Visa, Mastercard, and debit/credit cards",
  },
  ach: {
    id: "ach",
    label: "Pay with Bank (ACH)",
    description: "Direct bank account transfer",
  },
  blitzpay: {
    id: "blitzpay",
    label: "BlitzPay",
    description: "Instant account-to-account bank settlement",
  },
  crypto: {
    id: "crypto",
    label: "Crypto",
    description: "BTC, ETH, SOL, USDC, and USDT settlement",
  },
  google_pay: {
    id: "google_pay",
    label: "Google Pay",
    description: "Express checkout via Google Wallet",
  },
};

export const BRAND_REGISTRY: Record<BrandId, BrandConfig> = {
  default: {
    id: "default",
    name: "QorePay",
    tagline: "Fast, borderless payments and instant checkout.",
    domain: "localhost",
    url: "https://qorepay.example.com",
    domains: ["qorepay.example.com", "localhost"],
    assets: {
      ...cdnAssets("default"),
      faviconUrl: "/favicon.svg",
    },
    enabledPaymentMethods: ["card", "ach", "blitzpay", "crypto"],
    ui: {
      showLogo: true,
      showBrandTitleInDocument: true,
      allowBackToPaymentMethods: true,
      showDescriptorNotice: true,
    },
    auth: {
      allowSignup: true,
      allowPasswordReset: true,
      enableProfileDashboard: true,
    },
    security: {
      enableFingerprint: true,
    },
    checkout: {
      coinflowRetryBehavior: "reload",
    },
    theme: {
      primary: "#9FE870",
      onPrimary: "#163300",
      primaryHover: "#CDFFAD",
      primaryContainer: "#E2F6D5",
      onPrimaryContainer: "#163300",
      secondary: "#163300",
      surfaceCanvas: "#E8EBE6",
      surfaceContainer: "#F2F5F0",
      surfaceContainerHigh: "#E0E3DE",
      onSurfaceVariant: "#454745",
      outline: "#868685",
      outlineVariant: "#C4C7C3",
    },
  },

  brandie: {
    id: "brandie",
    name: "Brandie",
    tagline: "Seamless customer payments and instant checkout.",
    domain: "brandie.example.com",
    url: "https://brandie.example.com",
    domains: ["brandie.example.com", "brandie.localhost"],
    assets: cdnAssets("brandie"),
    enabledPaymentMethods: ["card", "ach", "blitzpay", "crypto"],
    ui: {
      showLogo: true,
      showBrandTitleInDocument: true,
      allowBackToPaymentMethods: true,
      showDescriptorNotice: false,
    },
    auth: {
      allowSignup: true,
      allowPasswordReset: true,
      enableProfileDashboard: true,
    },
    security: {
      enableFingerprint: true,
    },
    checkout: {
      coinflowRetryBehavior: "reload",
    },
    theme: {
      primary: "#8B5CF6",
      onPrimary: "#17003C",
      primaryHover: "#A078FF",
      primaryContainer: "#E9DDFF",
      onPrimaryContainer: "#23005C",
      secondary: "#3C0091",
      surfaceCanvas: "#E7E0ED",
      surfaceContainer: "#F5EEFB",
      surfaceContainerHigh: "#CBC4D1",
      onSurfaceVariant: "#49454F",
      outline: "#7A7580",
      outlineVariant: "#CBC4D1",
    },
  },

  cappay: {
    id: "cappay",
    name: "CapPay",
    tagline: "Fast, secure card and bank checkout.",
    domain: "cappay.example.com",
    url: "https://cappay.example.com",
    domains: ["cappay.example.com", "cappay.localhost"],
    assets: cdnAssets("cappay"),
    enabledPaymentMethods: ["card", "ach", "blitzpay", "crypto"],
    ui: {
      showLogo: false,
      showBrandTitleInDocument: false,
      allowBackToPaymentMethods: true,
      showDescriptorNotice: true,
    },
    auth: {
      allowSignup: true,
      allowPasswordReset: true,
      enableProfileDashboard: true,
    },
    security: {
      enableFingerprint: false,
    },
    checkout: {
      coinflowRetryBehavior: "reload",
    },
    theme: {
      primary: "#007EF9",
      onPrimary: "#001838",
      primaryHover: "#418FFF",
      primaryContainer: "#D7E3FF",
      onPrimaryContainer: "#001B3E",
      secondary: "#002F65",
      surfaceCanvas: "#E0E2ED",
      surfaceContainer: "#EEF0FB",
      surfaceContainerHigh: "#C4C6D0",
      onSurfaceVariant: "#43474F",
      outline: "#747780",
      outlineVariant: "#C4C6D0",
    },
  },

  drdigital: {
    id: "drdigital",
    name: "DR Digital",
    tagline: "Direct digital checkout and instant card processing.",
    domain: "drdigital.example.com",
    url: "https://drdigital.example.com",
    domains: ["drdigital.example.com", "drdigital.localhost"],
    assets: cdnAssets("drdigital"),
    enabledPaymentMethods: ["card", "crypto"],
    ui: {
      showLogo: true,
      showBrandTitleInDocument: true,
      allowBackToPaymentMethods: false,
      showDescriptorNotice: true,
    },
    auth: {
      allowSignup: false,
      allowPasswordReset: false,
      enableProfileDashboard: false,
    },
    security: {
      enableFingerprint: true,
    },
    checkout: {
      coinflowRetryBehavior: "open_new_tab",
    },
    theme: {
      primary: "#EE9B00",
      onPrimary: "#2A1800",
      primaryHover: "#FFB95A",
      primaryContainer: "#FFDDB6",
      onPrimaryContainer: "#2A1800",
      secondary: "#462A00",
      surfaceCanvas: "#EFE0D1",
      surfaceContainer: "#FEEEDF",
      surfaceContainerHigh: "#D2C4B6",
      onSurfaceVariant: "#4F453B",
      outline: "#817569",
      outlineVariant: "#D2C4B6",
    },
  },

  zinpay: {
    id: "zinpay",
    name: "ZinPay",
    tagline: "Modern payments across card, bank, and crypto.",
    domain: "zinpay.example.com",
    url: "https://zinpay.example.com",
    domains: ["zinpay.example.com", "zinpay.localhost"],
    assets: cdnAssets("zinpay"),
    enabledPaymentMethods: ["card", "ach", "blitzpay", "crypto"],
    ui: {
      showLogo: true,
      showBrandTitleInDocument: true,
      allowBackToPaymentMethods: true,
      showDescriptorNotice: true,
    },
    auth: {
      allowSignup: true,
      allowPasswordReset: true,
      enableProfileDashboard: true,
    },
    security: {
      enableFingerprint: true,
    },
    checkout: {
      coinflowRetryBehavior: "reload",
    },
    theme: {
      primary: "#7ED957",
      onPrimary: "#062100",
      primaryHover: "#9CF973",
      primaryContainer: "#CDFFB1",
      onPrimaryContainer: "#062100",
      secondary: "#0F3900",
      surfaceCanvas: "#DFE5D6",
      surfaceContainer: "#EDF3E4",
      surfaceContainerHigh: "#C3C9BA",
      onSurfaceVariant: "#43493E",
      outline: "#73796D",
      outlineVariant: "#C3C9BA",
    },
  },

  vral: {
    id: "vral",
    name: "Vral",
    tagline: "Streamlined checkout built for high conversion.",
    domain: "vral.example.com",
    url: "https://vral.example.com",
    domains: ["vral.example.com", "vral.localhost"],
    assets: cdnAssets("vral"),
    enabledPaymentMethods: ["card", "crypto"],
    ui: {
      showLogo: true,
      showBrandTitleInDocument: true,
      allowBackToPaymentMethods: false,
      showDescriptorNotice: true,
    },
    auth: {
      allowSignup: true,
      allowPasswordReset: true,
      enableProfileDashboard: true,
    },
    security: {
      enableFingerprint: true,
    },
    checkout: {
      coinflowRetryBehavior: "reload",
    },
    theme: {
      primary: "#FF7B00",
      onPrimary: "#321300",
      primaryHover: "#FF8D3E",
      primaryContainer: "#FFDBC8",
      onPrimaryContainer: "#321300",
      secondary: "#522300",
      surfaceCanvas: "#F5DED2",
      surfaceContainer: "#FFEDE5",
      surfaceContainerHigh: "#D8C2B7",
      onSurfaceVariant: "#53443B",
      outline: "#867369",
      outlineVariant: "#D8C2B7",
    },
  },
};

export const ALL_BRANDS: readonly BrandConfig[] = Object.values(BRAND_REGISTRY);

export function isBrandId(value: string | null | undefined): value is BrandId {
  return Boolean(value && value in BRAND_REGISTRY);
}

export function getBrandById(id: BrandId): BrandConfig {
  return BRAND_REGISTRY[id];
}
