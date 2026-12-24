"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

const FULL_TEXT = SITE_CONFIG.sshEndpoint;

export function SshPill() {
  const [copied, setCopied] = useState(false);
  const [displayText, setDisplayText] = useState<string>(FULL_TEXT);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || copied) return;

    let timer: ReturnType<typeof setTimeout>;
    let index = FULL_TEXT.length;
    let phase: "hold-full" | "deleting" | "hold-empty" | "typing" = "hold-full";

    const tick = () => {
      if (phase === "hold-full") {
        phase = "deleting";
        timer = setTimeout(tick, 2200);
        return;
      }

      if (phase === "deleting") {
        index -= 1;
        setDisplayText(FULL_TEXT.slice(0, index));
        if (index <= 0) {
          phase = "hold-empty";
          timer = setTimeout(tick, 380);
        } else {
          timer = setTimeout(tick, 32);
        }
        return;
      }

      if (phase === "hold-empty") {
        phase = "typing";
        timer = setTimeout(tick, 120);
        return;
      }

      index += 1;
      setDisplayText(FULL_TEXT.slice(0, index));
      if (index >= FULL_TEXT.length) {
        phase = "hold-full";
        timer = setTimeout(tick, 100);
      } else {
        timer = setTimeout(tick, 68);
      }
    };

    timer = setTimeout(tick, 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(FULL_TEXT);
      setCopied(true);
      window.setTimeout(() => {
        setCopied(false);
        setDisplayText(FULL_TEXT);
      }, 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${FULL_TEXT}`}
      className="surface-pill group mb-5 inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 backdrop-blur-md transition-[border-color,background-color] duration-150"
    >
      {/* Live status dot with subtle resonance ripple ring */}
      <span className="relative flex h-2 w-2 shrink-0 items-center justify-center" aria-hidden="true">
        <span className="ssh-dot-ring absolute inset-0 rounded-full bg-accent" />
        <span className="relative h-1.5 w-1.5 rounded-full bg-accent" />
      </span>

      {/* Fixed-width overlay stack so pill never jumps while typing/erasing */}
      <code className="relative inline-flex items-center font-mono text-[12px] text-ink-secondary transition-colors group-hover:text-ink">
        <span className="invisible select-none whitespace-pre pr-[7px]" aria-hidden="true">
          {FULL_TEXT}
        </span>
        <span className="absolute inset-0 inline-flex items-center whitespace-pre">
          <span>{copied ? "Copied to clipboard" : displayText}</span>
          {!copied && (
            <span
              aria-hidden="true"
              className="ssh-caret ml-[2px] inline-block h-[13px] w-[1.5px] shrink-0 rounded-[1px] bg-accent"
            />
          )}
        </span>
      </code>

      {copied ? (
        <Check className="h-3 w-3 shrink-0 text-accent" strokeWidth={2} aria-hidden="true" />
      ) : (
        <Copy
          className="h-3 w-3 shrink-0 text-ink-muted transition-colors group-hover:text-ink-secondary"
          strokeWidth={1.7}
          aria-hidden="true"
        />
      )}
    </button>
  );
}
