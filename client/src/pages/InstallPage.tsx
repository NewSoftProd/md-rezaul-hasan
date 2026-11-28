import { Download } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useInstallPrompt } from "@/hooks/useInstallPrompt";

const isInAppBrowser = (userAgent: string) =>
  /Instagram|FBAN|FBAV|FB_IAB|WhatsApp|Messenger/i.test(userAgent);

const isChromiumBrowser = (userAgent: string) =>
  /Chrome|Chromium|CriOS|Edg|OPR/i.test(userAgent);

const isSafariBrowser = (userAgent: string) =>
  /Safari/i.test(userAgent) && !/CriOS|FxiOS|EdgiOS|OPiOS/i.test(userAgent);

export default function InstallPage() {
  const { canInstall, isInstalled, isIOS, promptInstall } = useInstallPrompt();
  const userAgent = window.navigator.userAgent;
  const inAppBrowser = isInAppBrowser(userAgent);
  const iosSafari = isIOS && isSafariBrowser(userAgent);
  const chromiumBrowser = !isIOS && isChromiumBrowser(userAgent);

  return (
    <main className="flex min-h-svh items-center justify-center bg-background px-4 py-10 sm:px-6">
      <section className="w-full max-w-md rounded-3xl border border-border bg-card p-6 text-center shadow-xl sm:p-8">
        <img
          src={`${import.meta.env.BASE_URL}pwa-192x192.png`}
          alt="Md Rezaul Hasan app icon"
          width={96}
          height={96}
          className="mx-auto h-24 w-24 rounded-2xl shadow-md"
        />
        <p className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-accent">
          Rezaul Hasan
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-foreground">Install the app</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Add my portfolio to your home screen for quick, app-like access.
        </p>

        <div className="mt-7 min-h-40" role="status" aria-live="polite">
          {isInstalled ? (
            <div className="flex min-h-40 flex-col items-center justify-center gap-4">
              <p className="text-lg font-semibold text-foreground">App is installed</p>
              <Button asChild className="min-h-14 w-full text-base">
                <Link to="/" aria-label="Open the installed app">
                  Open app
                </Link>
              </Button>
            </div>
          ) : inAppBrowser ? (
            <p className="flex min-h-40 items-center justify-center text-sm leading-relaxed text-muted-foreground">
              Open this page in Chrome or Safari to install.
            </p>
          ) : iosSafari ? (
            <div className="flex min-h-40 flex-col justify-center text-left">
              <p className="mb-3 text-sm font-semibold text-foreground">
                Add to your iPhone home screen
              </p>
              <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                <li>Tap the Share button in Safari.</li>
                <li>Choose “Add to Home Screen”.</li>
                <li>Tap “Add” to finish.</li>
              </ol>
            </div>
          ) : chromiumBrowser ? (
            <div className="flex min-h-40 flex-col justify-center">
              <Button
                type="button"
                onClick={promptInstall}
                disabled={!canInstall}
                aria-label="Install Md Rezaul Hasan app"
                className="min-h-14 w-full gap-2 text-base font-semibold"
              >
                <Download className="h-5 w-5" aria-hidden="true" />
                Install app
              </Button>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {canInstall
                  ? "Tap to install the app on this device."
                  : "Install is becoming available. If this message stays, refresh this page and try again."}
              </p>
            </div>
          ) : (
            <p className="flex min-h-40 items-center justify-center text-sm leading-relaxed text-muted-foreground">
              Open this page in Chrome or Safari to install.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
