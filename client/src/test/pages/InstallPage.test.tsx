import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import InstallPage from "@/pages/InstallPage";

const originalUserAgent = window.navigator.userAgent;

function setUserAgent(userAgent: string) {
  Object.defineProperty(window.navigator, "userAgent", {
    configurable: true,
    value: userAgent,
  });
}

function renderInstallPage() {
  return render(
    <MemoryRouter initialEntries={["/install"]}>
      <Routes>
        <Route path="/install" element={<InstallPage />} />
      </Routes>
    </MemoryRouter>
  );
}

describe("InstallPage", () => {
  beforeEach(() => {
    setUserAgent(originalUserAgent);
    Object.defineProperty(window.navigator, "standalone", {
      configurable: true,
      value: false,
    });
  });

  it("shows Safari add-to-home-screen steps on iOS", () => {
    setUserAgent(
      "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Version/17.0 Mobile/15E148 Safari/604.1"
    );

    renderInstallPage();

    expect(screen.getByText("Tap the Share button in Safari.")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /install/i })).not.toBeInTheDocument();
  });

  it("shows a disabled install action while Chromium's prompt is unavailable", () => {
    setUserAgent("Mozilla/5.0 Chrome/131.0.0.0 Safari/537.36");

    renderInstallPage();

    expect(screen.getByRole("button", { name: "Install Md Rezaul Hasan app" })).toBeDisabled();
    expect(screen.getByText(/Install is becoming available/)).toBeInTheDocument();
  });

  it("prompts to install and shows the installed state after acceptance", async () => {
    setUserAgent("Mozilla/5.0 Chrome/131.0.0.0 Safari/537.36");
    renderInstallPage();

    const prompt = vi.fn().mockResolvedValue(undefined);
    const installEvent = Object.assign(new Event("beforeinstallprompt", { cancelable: true }), {
      prompt,
      userChoice: Promise.resolve({ outcome: "accepted" as const, platform: "web" }),
    });
    act(() => {
      window.dispatchEvent(installEvent);
    });

    const button = screen.getByRole("button", { name: "Install Md Rezaul Hasan app" });
    await waitFor(() => expect(button).toBeEnabled());
    await act(async () => {
      fireEvent.click(button);
      await Promise.resolve();
    });

    expect(prompt).toHaveBeenCalledOnce();
    expect(await screen.findByText("App is installed")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Open the installed app" })).toHaveAttribute(
      "href",
      "/"
    );
  });

  it("directs in-app browsers to open the page in Chrome or Safari", () => {
    setUserAgent("Mozilla/5.0 (iPhone) Instagram 320.0.0.0");

    renderInstallPage();

    expect(
      screen.getByText("Open this page in Chrome or Safari to install.")
    ).toBeInTheDocument();
  });

  it("shows the installed state when running in standalone mode", () => {
    Object.defineProperty(window.navigator, "standalone", {
      configurable: true,
      value: true,
    });

    renderInstallPage();

    expect(screen.getByText("App is installed")).toBeInTheDocument();
  });
});
