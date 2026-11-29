import { useState } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useInstallPrompt } from "@/hooks/useInstallPrompt";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function PwaInstallButton() {
  const { canInstall, isInstalled, isIOS, promptInstall } = useInstallPrompt();
  const [showInstructions, setShowInstructions] = useState(false);

  const handleInstall = async () => {
    if (!canInstall) {
      setShowInstructions(true);
      return;
    }

    await promptInstall();
  };

  if (isInstalled) {
    return null;
  }

  return (
    <>
      <Button variant="outline" onClick={handleInstall} className="gap-2">
        <Download className="h-4 w-4" />
        {canInstall ? "Install app" : "Add to Home Screen"}
      </Button>

      <Dialog open={showInstructions} onOpenChange={setShowInstructions}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Install this portfolio</DialogTitle>
            <DialogDescription>
              Add it to your home screen for quick, app-like access.
            </DialogDescription>
          </DialogHeader>
          {isIOS ? (
            <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
              <li>Open this page in Safari.</li>
              <li>Tap the Share button.</li>
              <li>Choose “Add to Home Screen”, then tap “Add”.</li>
            </ol>
          ) : (
            <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
              <li>Open your browser menu.</li>
              <li>Choose “Install app” or “Add to Home screen”.</li>
              <li>Confirm the installation.</li>
            </ol>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
