"use client";

import { useEffect, useRef, useState } from "react";

const EASING = "cubic-bezier(0, 0, 0.2, 1)";
const EXPAND_MS = 220;
const COLLAPSE_MS = 160;
const COLLAPSE_DEBOUNCE_MS = 160;
const MOBILE_DELAY_MS = 800;
const MOBILE_BREAKPOINT = 768;

function resolvedFontFamily(): string {
  const v = getComputedStyle(document.documentElement)
    .getPropertyValue("--font-dm-mono")
    .trim();
  return v ? `${v}, 'DM Mono', monospace` : "'DM Mono', monospace";
}

function measureText(text: string, weight: number): number {
  const el = document.createElement("span");
  el.style.fontFamily = resolvedFontFamily();
  el.style.fontSize = "15px";
  el.style.letterSpacing = "-0.03em";
  el.style.wordSpacing = "-4px";
  el.style.fontWeight = String(weight);
  el.style.whiteSpace = "nowrap";
  el.style.lineHeight = "1";
  el.style.position = "fixed";
  el.style.visibility = "hidden";
  el.style.pointerEvents = "none";
  el.style.top = "-9999px";
  el.style.left = "-9999px";
  el.textContent = text;
  document.body.appendChild(el);
  const w = el.getBoundingClientRect().width;
  document.body.removeChild(el);
  return Math.ceil(w) + 2;
}

interface Widths {
  ohan: number;
  armar: number;
}

interface NavMarkProps {
  onExpandChange?: (expanded: boolean) => void;
}

export function NavMark({ onExpandChange }: NavMarkProps = {}) {
  const [widths, setWidths] = useState<Widths | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [animate, setAnimate] = useState(false);
  const isMobileRef = useRef(false);
  const collapseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mobileTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const setExpandedWithCallback = (val: boolean | ((prev: boolean) => boolean)) => {
    setExpanded((prev) => {
      const next = typeof val === "function" ? val(prev) : val;
      onExpandChange?.(next);
      return next;
    });
  };

  useEffect(() => {
    document.fonts.ready.then(() => {
      isMobileRef.current = window.innerWidth < MOBILE_BREAKPOINT;
      setWidths({
        ohan: measureText("ohan\u00A0", 400),
        armar: measureText("armar", 400),
      });
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setAnimate(true));
      });
      if (isMobileRef.current) {
        mobileTimer.current = setTimeout(() => {
          setExpandedWithCallback(true);
        }, MOBILE_DELAY_MS);
      }
    });
    return () => {
      if (mobileTimer.current) clearTimeout(mobileTimer.current);
      if (collapseTimer.current) clearTimeout(collapseTimer.current);
    };
  }, []);

  function handleEnter() {
    if (isMobileRef.current) return;
    if (collapseTimer.current) {
      clearTimeout(collapseTimer.current);
      collapseTimer.current = null;
    }
    if (widths) setExpandedWithCallback(true);
  }

  function handleLeave() {
    if (isMobileRef.current) return;
    collapseTimer.current = setTimeout(() => {
      setExpandedWithCallback(false);
      collapseTimer.current = null;
    }, COLLAPSE_DEBOUNCE_MS);
  }

  function handleTap() {
    return;
  }

  const duration = expanded ? EXPAND_MS : COLLAPSE_MS;
  const expandT = animate ? `width ${duration}ms ${EASING}` : "none";
  const underscoreT = animate ? `opacity ${Math.round(duration * 0.45)}ms ease` : "none";

  const container: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "baseline",
    fontFamily: "var(--font-dm-mono), 'DM Mono', monospace",
    fontSize: "15px",
    letterSpacing: "-0.03em",
    wordSpacing: "-4px",
    lineHeight: 1,
    whiteSpace: "nowrap",
    cursor: "pointer",
    userSelect: "none" as const,
    padding: "6px 10px 6px 0",
    margin: "-6px -10px -6px 0",
  };

  if (!widths) {
    return (
      <div style={container}>
        <span style={{ fontWeight: 400, color: "var(--text)" }}>RP</span>
        <span style={{ fontWeight: 300, color: "var(--text)", opacity: 0.28 }}>_DEV</span>
      </div>
    );
  }

  const clip = (w: number): React.CSSProperties => ({
    flexShrink: 0,
    minWidth: 0,
    overflow: "hidden",
    width: expanded ? w : 0,
    transition: expandT,
  });

  const revealText: React.CSSProperties = {
    display: "block",
    whiteSpace: "nowrap",
    fontWeight: 400,
    color: "var(--text)",
  };

  return (
    <div style={container} onMouseEnter={handleEnter} onMouseLeave={handleLeave} onClick={handleTap}>
      <span style={{ fontWeight: 400, color: "var(--text)" }}>R</span>
      <span style={clip(widths.ohan)}>
        <span style={revealText}>ohan{"\u00A0"}</span>
      </span>
      <span style={{ fontWeight: 400, color: "var(--text)" }}>P</span>
      <span style={clip(widths.armar)}>
        <span style={revealText}>armar</span>
      </span>
      <span style={{
        fontWeight: 300,
        color: "var(--text)",
        opacity: expanded ? 0 : 0.28,
        transition: underscoreT,
      }}>_</span>
      <span style={{ fontWeight: 300, color: "var(--text)", opacity: 0.28 }}>DEV</span>
    </div>
  );
}
