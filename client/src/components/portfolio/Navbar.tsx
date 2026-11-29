import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, QrCode, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navLinks } from "@/data/navigation";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isResumePage = location.pathname === "/resume";

  const handleExperienceClick = () => {
    navigate("/#experience");
  };

  const handleQrCodeClick = () => {
    setMobileOpen(false);
    if (location.pathname !== "/") {
      navigate("/#qr-code");
      return;
    }

    if (location.hash === "#qr-code") {
      const destination = window.matchMedia(
        "(min-width: 1280px) and (hover: hover) and (pointer: fine)"
      ).matches
        ? "desktop"
        : "mobile";
      document
        .querySelector<HTMLElement>(`[data-qr-destination="${destination}"]`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    navigate("/#qr-code");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <nav className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex min-w-0 items-center gap-2">
          <button
            onClick={handleQrCodeClick}
            aria-label="Scroll to QR code"
            title="QR Code"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent ring-1 ring-accent/40 transition-colors hover:bg-accent/25 lg:hidden"
          >
            <QrCode className="h-5 w-5" />
          </button>
          <Link to="/" className="max-w-[220px] truncate font-serif text-lg tracking-tight text-foreground sm:max-w-none sm:text-xl">
            MD REZAUL HASAN
          </Link>
        </div>

        {/* Desktop */}
        <ul className="hidden items-center gap-4 lg:flex xl:gap-6">
          {isResumePage ? (
            <li>
              <button
                onClick={handleExperienceClick}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Experiences
              </button>
            </li>
          ) : (
            navLinks.map((link) =>
              link.href.startsWith("#") ? (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ) : (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              )
            )
          )}
          <li>
            <button
              onClick={handleQrCodeClick}
              className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-3 py-2 text-sm font-semibold text-accent ring-1 ring-accent/40 transition-colors hover:bg-accent/25"
            >
              <QrCode className="h-4 w-4" />
              QR Code
            </button>
          </li>
        </ul>

        {/* Mobile toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-b border-border bg-background lg:hidden">
          <ul className="container mx-auto flex flex-col gap-1 px-4 py-4">
            {isResumePage ? (
              <li>
                <button
                  onClick={() => {
                    handleExperienceClick();
                    setMobileOpen(false);
                  }}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  Experiences
                </button>
              </li>
            ) : (
              navLinks.map((link) =>
                link.href.startsWith("#") ? (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ) : (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              )
            )}
          </ul>
        </div>
      )}
    </header>
  );
}
