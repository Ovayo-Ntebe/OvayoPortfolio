import React from "react";
import { Outlet } from "react-router-dom";
import Nav from "./Nav";
import { useMagneticCursor, GLOBAL_CSS } from "./UI";

export default function Layout() {
  const { ringRef, labelRef } = useMagneticCursor();

  return (
    <div className="page">
      <style>{GLOBAL_CSS + `
        .nav {
          position: fixed; top: 24px; left: 50%; transform: translateX(-50%); z-index: 60;
          display: flex; align-items: center; gap: 4px;
          background: rgba(255,255,255,0.55); backdrop-filter: blur(16px) saturate(160%);
          border: 1px solid rgba(176,139,90,0.35); border-radius: 40px;
          padding: 6px; box-shadow: 0 8px 30px -14px rgba(33,26,22,0.25);
        }
        .nav-indicator {
          position: absolute; top: 6px; bottom: 6px; border-radius: 30px;
          background: var(--ink); transition: left 0.35s cubic-bezier(0.22,1,0.36,1), width 0.35s cubic-bezier(0.22,1,0.36,1);
          z-index: 0;
        }
        .nav button {
          position: relative; z-index: 1; background: none; border: none; cursor: pointer;
          padding: 9px 18px; font-size: 12px; letter-spacing: 0.05em; text-transform: uppercase;
          color: var(--walnut); transition: color 0.3s ease;
        }
        .nav button.active { color: var(--paper); }

        footer { text-align: center; padding: 34px 6vw 54px; font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--walnut); opacity: 0.7; }

        @media (max-width: 900px) {
          .nav { flex-wrap: wrap; max-width: 92vw; }
        }
      `}</style>

      <div className="cursor-ring" ref={ringRef}>
        <span className="cursor-label" ref={labelRef}></span>
      </div>

      <Nav />
      <main><Outlet /></main>
      <footer>The Software Engineer Issue — Ovayo Ntebe, 2026</footer>
    </div>
  );
}