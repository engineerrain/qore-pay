import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useRouteLoaderData,
} from "react-router";

import type { Route } from "./+types/root";
import { BrandProvider } from "@/brands/BrandContext";
import { DEFAULT_BRAND_ID, getBrandById } from "@/brands/registry";
import { resolveBrandFromRequest } from "@/brands/resolve.server";
import { getBrandStyleObject } from "@/brands/theme";
import "@/app.css";

export async function loader({ request }: Route.LoaderArgs) {
  const brand = resolveBrandFromRequest(request);
  return { brand };
}

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@800;900&display=swap",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Red+Hat+Mono:wght@500&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const rootData = useRouteLoaderData<typeof loader>("root");
  const brand = rootData?.brand ?? getBrandById(DEFAULT_BRAND_ID);

  return (
    <html
      lang="en"
      data-brand={brand.id}
      style={getBrandStyleObject(brand.theme)}
    >
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content={brand.theme.primary} />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href={brand.assets.faviconUrl}
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href={brand.assets.faviconUrl}
        />
        <Meta />
        <Links />
      </head>
      <body className="min-h-screen bg-surface-canvas text-on-surface font-body antialiased">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App({ loaderData }: Route.ComponentProps) {
  return (
    <BrandProvider brand={loaderData.brand}>
      <Outlet />
    </BrandProvider>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="p-lg max-w-228 mx-auto">
      <div className="bg-surface rounded-lg border border-outline-variant p-lg">
        <h1 className="font-headline text-headline-md text-on-surface">
          {message}
        </h1>
        <p className="mt-sm text-body-md text-on-surface-variant">{details}</p>
        {stack && (
          <pre className="mt-md w-full p-md overflow-x-auto rounded-sm border border-outline-variant bg-surface-container font-mono text-label-sm">
            <code>{stack}</code>
          </pre>
        )}
      </div>
    </main>
  );
}
