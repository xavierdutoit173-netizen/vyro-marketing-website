import { Link } from "@tanstack/react-router";
import { Cookie } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { needsAnswer, onConsentChange, readChoice, saveChoices, type Purpose } from "@/lib/consent";

/** This site only uses the analytics purpose; no advertising tags are installed. */
const PURPOSES: Purpose[] = ["analytics"];
export const OPEN_COOKIE_SETTINGS = "open-cookie-settings";

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS));
}

export function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [gpc, setGpc] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setGpc(
      (navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true,
    );
    let alive = true;
    void needsAnswer(PURPOSES).then((needed) => alive && setShowBanner(needed));
    const off = onConsentChange(() => setAnalytics(readChoice("analytics") === "granted"));
    const open = () => {
      setAnalytics(readChoice("analytics") === "granted");
      setSettingsOpen(true);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS, open);
    return () => {
      alive = false;
      off();
      window.removeEventListener(OPEN_COOKIE_SETTINGS, open);
    };
  }, []);

  useEffect(() => {
    if (showBanner) panelRef.current?.focus();
  }, [showBanner]);

  const decideAll = (choice: "granted" | "denied") => {
    saveChoices(Object.fromEntries(PURPOSES.map((p) => [p, choice])));
    setShowBanner(false);
  };

  const saveSettings = () => {
    saveChoices({ analytics: analytics ? "granted" : "denied" });
    setSettingsOpen(false);
    setShowBanner(false);
  };

  return (
    <>
      <AnimatePresence>
        {showBanner && (
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            role="region"
            aria-label="Cookie choices"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="glass fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-2xl rounded-2xl border border-border p-5 shadow-card outline-none md:bottom-6 md:p-6"
          >
            <div className="flex gap-4">
              <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-elevated text-primary sm:flex">
                <Cookie className="size-5" aria-hidden="true" />
              </span>
              <div className="flex-1">
                <h2 className="font-display text-base font-semibold">Your privacy, your choice</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  We count visits without cookies. If you accept, we also measure clicks. Read our{" "}
                  <Link
                    to="/privacy"
                    className="font-medium text-primary underline underline-offset-4"
                  >
                    privacy policy
                  </Link>{" "}
                  and{" "}
                  <Link
                    to="/cookies"
                    className="font-medium text-primary underline underline-offset-4"
                  >
                    cookie policy
                  </Link>
                  .
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <div className="grid flex-1 grid-cols-2 gap-2 sm:flex-none">
                    <Button
                      onClick={() => decideAll("granted")}
                      className="h-11 rounded-full px-6 font-semibold"
                    >
                      Accept all
                    </Button>
                    <Button
                      onClick={() => decideAll("denied")}
                      className="h-11 rounded-full px-6 font-semibold"
                    >
                      Reject all
                    </Button>
                  </div>
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setAnalytics(readChoice("analytics") === "granted");
                      setSettingsOpen(true);
                    }}
                    className="h-11 rounded-full px-4 font-semibold underline underline-offset-4"
                  >
                    Cookie settings
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
        <DialogContent className="max-w-lg border-border bg-card">
          <DialogHeader>
            <DialogTitle className="font-display">Cookie settings</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Choose what we may measure. You can change this any time from the footer.
            </DialogDescription>
          </DialogHeader>

          {gpc && (
            <p className="rounded-xl border border-primary/40 bg-elevated p-3 text-sm text-foreground">
              Your browser is sending a Global Privacy Control signal, so we treat optional tracking
              as rejected and the switch below is turned off.
            </p>
          )}

          <ul className="space-y-3">
            <li className="flex items-start justify-between gap-4 rounded-xl border border-border bg-background/50 p-4">
              <div>
                <p className="font-semibold">Necessary</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Remembers your cookie choice in your browser so we don't ask again. Always on.
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-elevated px-3 py-1 text-xs font-semibold text-primary">
                Always on
              </span>
            </li>
            <li className="flex items-start justify-between gap-4 rounded-xl border border-border bg-background/50 p-4">
              <div>
                <label htmlFor="consent-analytics" className="font-semibold">
                  Analytics, provided by Lovable
                </label>
                <p id="consent-analytics-desc" className="mt-1 text-sm text-muted-foreground">
                  Lets us see which buttons and links are clicked so we can improve the site. No
                  cookies, no personal profile.
                </p>
              </div>
              <Switch
                id="consent-analytics"
                aria-describedby="consent-analytics-desc"
                checked={gpc ? false : analytics}
                disabled={gpc}
                onCheckedChange={setAnalytics}
                className="mt-1 data-[state=unchecked]:bg-muted-foreground/50"
              />
            </li>
          </ul>

          <DialogFooter>
            <Button onClick={saveSettings} className="h-11 rounded-full px-6 font-semibold">
              Save my choices
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
