// src/components/InstallButton.tsx
"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Download } from "lucide-react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

// Is the app already running as an installed PWA?
function subscribeStandalone(callback: () => void) {
  const mql = window.matchMedia("(display-mode: standalone)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}
function getStandalone() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

// Is this an iPhone/iPad? It never changes, so there's nothing to subscribe to.
const subscribeNever = () => () => {};
const getIsIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent);

export default function InstallButton() {
  const isStandalone = useSyncExternalStore(
    subscribeStandalone,
    getStandalone,
    () => false // server snapshot
  );
  const isIos = useSyncExternalStore(subscribeNever, getIsIos, () => false);

  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [justInstalled, setJustInstalled] = useState(false);
  const [showIosHelp, setShowIosHelp] = useState(false);

  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault(); // stop the browser's own banner
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setJustInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  async function handleInstall() {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      setDeferredPrompt(null); // the prompt can only be used once
    } else if (isIos) {
      setShowIosHelp(true);
    }
  }

  if (isStandalone || justInstalled || (!deferredPrompt && !isIos)) return null;

  return (
    <div>
      <button onClick={handleInstall} className="flex items-center gap-2">
        <Download size={18} />
        Install app
      </button>
      {showIosHelp && (
        <p>Tap the Share icon in Safari, then choose “Add to Home Screen”.</p>
      )}
    </div>
  );
}