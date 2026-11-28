import { QrCode } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

export function QrCodeCard() {
  const siteUrl = new URL(import.meta.env.BASE_URL, window.location.origin).toString();

  return (
    <div className="qr-card mx-auto flex max-w-sm flex-col items-center gap-4 rounded-2xl border border-border bg-card p-4 text-center shadow-lg sm:flex-row sm:text-left">
      <div className="shrink-0 rounded-xl bg-white p-2 shadow-inner">
        <QRCodeSVG
          value={siteUrl}
          size={160}
          includeMargin
          className="qr-code-svg h-36 w-36 sm:h-40 sm:w-40"
          aria-label={`QR code linking to ${siteUrl}`}
        />
      </div>
      <div className="qr-card-copy min-w-0">
        <p className="qr-card-label mb-1 flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent sm:justify-start">
          <QrCode className="h-3.5 w-3.5" />
          Scan to visit
        </p>
        <h2 className="qr-card-title font-serif text-lg leading-tight text-foreground">
          Open my portfolio
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Open your phone camera and point it at this code to visit my website.
        </p>
      </div>
    </div>
  );
}
