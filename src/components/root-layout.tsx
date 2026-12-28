import { QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  useRouter,
  useLoaderData,
  useRouteContext,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { T, useGT } from "gt-react";
import { GTProvider } from "gt-tanstack-start";
import { useEffect, type ReactNode } from "react";

import { reportLovableError } from "../lib/lovable-error-reporting";
import { Toaster, trackdubTokens } from "@/design-system/design-system-studio-95f532";
import { WebMcpProvider } from "@/components/webmcp-provider";
import { TrackdubLogo } from "@/components/trackdub-logo";
import {
  bootMonitoringScript,
  markBootReady,
  recordPageBoundaryFailure,
} from "@/lib/boot-monitoring";

const bootSplashCss = `
#td-boot{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${trackdubTokens.space.margin}px;background:${trackdubTokens.color.background.value};color:${trackdubTokens.color.foreground.value};font-family:${trackdubTokens.font.body.family},${trackdubTokens.font.body.fallback};visibility:hidden;animation:td-boot-show 0s .8s forwards}
@keyframes td-boot-show{to{visibility:visible}}
#td-boot.td-boot-slow{visibility:visible;animation:none}
#td-boot.td-boot-done{display:none;animation:none}
#td-boot img{width:44px;height:auto;display:block}
#td-boot .td-word{font-family:"Instrument Serif",Georgia,serif;font-size:34px;line-height:1;letter-spacing:-0.01em}
#td-boot .td-word em{font-style:normal;color:${trackdubTokens.color.accent.value}}
#td-boot .td-status{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:${trackdubTokens.color.mutedForeground.value}}
#td-boot .td-bar{width:180px;height:2px;background:${trackdubTokens.color.secondary.value};overflow:hidden;border-radius:1px}
#td-boot .td-bar i{display:block;height:100%;width:40%;background:${trackdubTokens.color.accent.value};animation:td-boot-slide 1.1s ease-in-out infinite}
@keyframes td-boot-slide{0%{transform:translateX(-100%)}100%{transform:translateX(450%)}}
#td-boot .td-retry{display:none;flex-direction:column;align-items:center;gap:12px;text-align:center;max-width:320px}
#td-boot.td-boot-slow .td-bar,#td-boot.td-boot-slow .td-status-loading{display:none}
#td-boot.td-boot-slow .td-retry{display:flex}
#td-boot .td-retry p{margin:0;font-size:14px;line-height:1.5;color:${trackdubTokens.color.mutedForeground.value}}
#td-boot .td-retry button{font:inherit;font-size:13px;letter-spacing:.08em;text-transform:uppercase;padding:10px 22px;background:${trackdubTokens.color.primary.value};color:${trackdubTokens.color.primaryForeground.value};border:0;border-radius:2px;cursor:pointer}
#td-boot .td-retry button:hover{background:${trackdubTokens.color.secondary.value}}
@media (prefers-reduced-motion:reduce){#td-boot .td-bar i{animation:none;width:100%}}
`;

const bootWatchdogScript = bootMonitoringScript(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
);

function dismissBootSplash() {
  markBootReady();
  (window as unknown as { __tdBooted?: boolean }).__tdBooted = true;
  const w = window as unknown as { __tdBootTimer?: number };
  if (w.__tdBootTimer) clearTimeout(w.__tdBootTimer);
  const el = document.getElementById("td-boot");
  if (!el) return;
  el.classList.add("td-boot-done");
}

export function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">
          <T>Page not found</T>
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          <T>The page you're looking for doesn't exist or has been moved.</T>
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <T>Go home</T>
          </Link>
        </div>
      </div>
    </div>
  );
}

export function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
    recordPageBoundaryFailure();
    // Reveal the existing error screen rather than leaving the splash over it.
    dismissBootSplash();
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          <T>This page didn't load</T>
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          <T>Something went wrong on our end. You can try refreshing or head back home.</T>
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <T>Try again</T>
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            <T>Go home</T>
          </a>
        </div>
      </div>
    </div>
  );
}

function BootSplash() {
  const gt = useGT();

  return (
    <div id="td-boot" role="status" aria-label={gt("Trackdub is loading")}>
      <div className="td-word">
        <TrackdubLogo />
      </div>
      <div className="td-bar" aria-hidden="true">
        <i />
      </div>
      <div className="td-status td-status-loading">
        <T>Loading the workstation</T>
      </div>
      <div className="td-retry">
        <p>
          <T>
            This is taking longer than usual. The site may be restarting — try reloading, and it
            should be ready in a moment.
          </T>
        </p>
        <button id="td-boot-reload" type="button">
          <T>Reload page</T>
        </button>
      </div>
    </div>
  );
}

export function RootShell({ children }: { children: ReactNode }) {
  const { locale, translations } = useLoaderData({ from: "__root__" });

  return (
    <html lang={locale}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootWatchdogScript }} />
        <HeadContent />
        <style dangerouslySetInnerHTML={{ __html: bootSplashCss }} />
        <noscript>
          <style>{"#td-boot{display:none!important}"}</style>
        </noscript>
      </head>
      <body>
        <GTProvider locale={locale} translations={translations}>
          <BootSplash />
          {children}
        </GTProvider>
        <Scripts />
      </body>
    </html>
  );
}

export function RootComponent() {
  const { queryClient } = useRouteContext({ from: "__root__" });

  useEffect(() => {
    dismissBootSplash();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <WebMcpProvider />
      <Toaster />
    </QueryClientProvider>
  );
}
