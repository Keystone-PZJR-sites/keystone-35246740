"use client";

import { Button } from "@keystonepzjr/marketing-design-system/button";
import { useCookieConsent } from "@keystone-sites/widgets/consent/useCookieConsent";
import { useId } from "react";
import { createPortal } from "react-dom";
import "./consent-bar.css";

const EXIT_MS = 200;

const LINE = {
  gdpr: "Cookies for analytics and ads stay off until you say yes.",
  ccpa: "We use cookies for analytics and ads. You can opt out any time.",
};

const SWITCHES = [
  { key: "analytics", name: "Analytics" },
  { key: "advertising", name: "Advertising" },
] as const;

function Privacy() {
  return (
    <>
      View{" "}
      <a href="/privacy-policy" className="consent__link">
        Privacy Policy
      </a>
    </>
  );
}

/** The consent bar: the nav's white pill at the window's foot, one line with its choices in it.
 * What it does is the widget's (`useCookieConsent`); this is only how it looks. */
export function ConsentBar({ forceOpen, onClose }: { forceOpen?: boolean; onClose?: () => void }) {
  const {
    open,
    exiting,
    regime,
    gdpr,
    view,
    draft,
    setDraft,
    ref,
    onKeyDown,
    close,
    manage,
    acceptAll,
    rejectAll,
    save,
    gotIt,
    optOut,
  } = useCookieConsent({ forceOpen, onClose, exitMs: EXIT_MS });
  const title = useId();

  if (!open) return null;

  return createPortal(
    <div className="ks" style={{ display: "contents" }}>
      <div
        ref={ref}
        role="dialog"
        aria-labelledby={title}
        tabIndex={-1}
        className="consent"
        data-view={view}
        data-exiting={exiting || undefined}
        onKeyDown={onKeyDown}
      >
        <div aria-live="polite" className="consent__live">
          {view === "saved" ? (
            <p className="consent__saved" id={title}>
              <svg
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2 6.5 4.5 9 10 3.5" />
              </svg>
              Preferences saved.
            </p>
          ) : (
            <>
              {view === "manage" ? (
                <>
                  <h2 className="consent__line consent__line--title" id={title}>
                    Cookie preferences
                  </h2>
                  <div className="consent__switches">
                    {SWITCHES.map(({ key, name }) => (
                      <button
                        key={key}
                        type="button"
                        role="switch"
                        aria-checked={draft[key]}
                        className="consent__switch"
                        onClick={() => setDraft((prev) => ({ ...prev, [key]: !prev[key] }))}
                      >
                        {name}
                        <span className="consent__track" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                  <p className="consent__line consent__line--view">
                    <Privacy />
                  </p>
                </>
              ) : (
                <p className="consent__line" id={title}>
                  {LINE[regime]} <Privacy />
                </p>
              )}
              {gdpr && view === "notice" && (
                <Button variant="ghost" corners="square" onClick={manage}>
                  Manage
                </Button>
              )}
              <div className="consent__keys">
                {view === "manage" ? (
                  <>
                    <Button variant="ink" corners="square" onClick={save}>
                      Save preferences
                    </Button>
                    <Button variant="stone" corners="square" onClick={rejectAll}>
                      Reject all
                    </Button>
                  </>
                ) : (
                  <>
                    <Button variant="ink" corners="square" onClick={gdpr ? acceptAll : gotIt}>
                      {gdpr ? "Accept all" : "Got it"}
                    </Button>
                    <Button variant="stone" corners="square" onClick={gdpr ? rejectAll : optOut}>
                      {gdpr ? "Reject all" : "Opt out of tracking"}
                    </Button>
                  </>
                )}
              </div>
              <button
                type="button"
                className="consent__close"
                aria-label="Dismiss cookie notice"
                onClick={close}
              >
                <svg
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M2 2l8 8M10 2l-8 8" />
                </svg>
              </button>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
