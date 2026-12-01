"use client";

import { Composer, useComposer } from "@keystonepzjr/marketing-design-system/composer";
import { useScrollProgress } from "@keystonepzjr/marketing-design-system/motion";
import { Nav } from "@keystonepzjr/marketing-design-system/nav";
import Script from "next/script";
import { type ReactNode, useRef, useState } from "react";
import { HANDOFF_SCRIPT, launch, LOGIN_URL } from "@/site/console";
import { LINKS } from "@/site/site";
import { WILDCARDS } from "@/site/home/content";
import { Lockup } from "@/site/lockup";
import "./work.css";

const TRY_PROMPT = "I want to try Keystone";

/** A page of the work: the nav, the page, and a foot on ink with the composer over the site's
    lockup. The nav's Try Keystone drops its prompt into that composer, and the nav turns to ink
    as the foot comes up under it. */
export function WorkShell({
  close,
  placeholder,
  children,
}: {
  /** What the foot says over its composer. */
  close: ReactNode;
  placeholder: string;
  children: ReactNode;
}) {
  const closing = useComposer({ onSend: (prompt, from) => launch(prompt, from, "site_foot") });
  const [dark, setDark] = useState(false);
  const foot = useRef<HTMLElement>(null);
  useScrollProgress(
    foot,
    (_, node) => {
      setDark(node.getBoundingClientRect().top < 64);
    },
    "pass",
  );
  return (
    <div className="ks work" id="top">
      <Nav
        home={{ label: "Keystone, home", href: "/" }}
        links={LINKS}
        login={{ label: "Log in", href: LOGIN_URL }}
        cta={{
          label: "Try Keystone",
          onClick: () => {
            closing.load(TRY_PROMPT);
          },
        }}
        tone={dark ? "ink" : undefined}
      />
      <main className="work-main">{children}</main>
      <footer ref={foot} className="ks-ground work-close" data-ground="ink">
        <div className="work-close__ask">
          {close}
          <div className="work-composer">
            <Composer composer={closing} tone="ink" placeholder={placeholder} prompts={WILDCARDS} />
          </div>
        </div>
        <Lockup />
      </footer>
      <Script src={HANDOFF_SCRIPT} strategy="lazyOnload" />
    </div>
  );
}
