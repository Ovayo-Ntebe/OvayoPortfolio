import React, { useEffect, useRef, useState } from "react";

export function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z"/>
    </svg>
  );
}

export function useMagneticCursor() {
  const ringRef = useRef(null);
  const labelRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const isFine = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
    if (!isFine) return;

    const ring = ringRef.current;
    if (!ring) return;
    ring.style.display = "block";

    const onMove = (e) => {
      target.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", onMove);

    let raf;
    const tick = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.18;
      pos.current.y += (target.current.y - pos.current.y) * 0.18;
      ring.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };
    tick();

    const refreshTargets = () => {
      document.querySelectorAll("[data-cursor]").forEach((el) => {
        if (el._cursorHandlers) {
          el.removeEventListener("mouseenter", el._cursorHandlers[0]);
          el.removeEventListener("mouseleave", el._cursorHandlers[1]);
        }
        const enter = () => {
          ring.classList.add("cursor-active");
          if (labelRef.current) labelRef.current.textContent = el.getAttribute("data-cursor") || "";
        };
        const leave = () => {
          ring.classList.remove("cursor-active");
          if (labelRef.current) labelRef.current.textContent = "";
        };
        el.addEventListener("mouseenter", enter);
        el.addEventListener("mouseleave", leave);
        el._cursorHandlers = [enter, leave];
      });
    };

    refreshTargets();
    const observer = new MutationObserver(refreshTargets);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      observer.disconnect();
      document.querySelectorAll("[data-cursor]").forEach((el) => {
        if (el._cursorHandlers) {
          el.removeEventListener("mouseenter", el._cursorHandlers[0]);
          el.removeEventListener("mouseleave", el._cursorHandlers[1]);
        }
      });
    };
  }, []);

  return { ringRef, labelRef };
}

export function Magnetic({ as: Tag = "div", className = "", children, ...props }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.22}px, ${y * 0.28}px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };
  return (
    <Tag ref={ref} className={`magnetic ${className}`} onMouseMove={onMove} onMouseLeave={onLeave} {...props}>
      {children}
    </Tag>
  );
}

export function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "reveal-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function PlaceholderArt({ variant }) {
  const svgs = {
    "art-1": (
      <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="400" fill="#F6F2EA" />
        <circle cx="120" cy="130" r="150" fill="none" stroke="#B08B5A" strokeWidth="1.2" opacity="0.6" />
        <circle cx="120" cy="130" r="95" fill="none" stroke="#211A16" strokeWidth="0.7" opacity="0.4" />
        <line x1="0" y1="260" x2="400" y2="180" stroke="#6B5644" strokeWidth="0.6" opacity="0.5" />
        <line x1="0" y1="300" x2="400" y2="340" stroke="#B08B5A" strokeWidth="0.6" opacity="0.5" />
        <circle cx="300" cy="300" r="6" fill="#B08B5A" />
      </svg>
    ),
    "art-2": (
      <svg viewBox="0 0 700 400" preserveAspectRatio="xMidYMid slice">
        <rect width="700" height="400" fill="#211A16" />
        <path d="M0 260 Q175 150 350 260 T700 260" stroke="#B08B5A" strokeWidth="1" fill="none" opacity="0.7" />
        <path d="M0 300 Q175 200 350 300 T700 300" stroke="#F6F2EA" strokeWidth="0.6" fill="none" opacity="0.4" />
        <circle cx="560" cy="120" r="60" fill="none" stroke="#C79A8B" strokeWidth="1" opacity="0.6" />
        <circle cx="560" cy="120" r="2.5" fill="#C79A8B" />
      </svg>
    ),
    "art-3": (
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="300" fill="#F6F2EA" />
        <rect x="40" y="60" width="1" height="180" fill="#6B5644" opacity="0.5" />
        <rect x="90" y="30" width="1" height="240" fill="#6B5644" opacity="0.3" />
        <rect x="140" y="90" width="1" height="140" fill="#B08B5A" opacity="0.7" />
        <circle cx="290" cy="150" r="70" fill="none" stroke="#211A16" strokeWidth="0.7" opacity="0.35" />
      </svg>
    ),
    "art-4": (
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="300" fill="#211A16" />
        <polygon points="200,40 340,260 60,260" fill="none" stroke="#B08B5A" strokeWidth="0.8" opacity="0.6" />
        <polygon points="200,90 300,240 100,240" fill="none" stroke="#F6F2EA" strokeWidth="0.5" opacity="0.35" />
      </svg>
    ),
  };
  return <div className="plate-art">{svgs[variant]}</div>;
}

export const GLOBAL_CSS = `
  :root {
    --paper: #FFFFFF;
    --ivory: #F6F2EA;
    --ink: #211A16;
    --walnut: #6B5644;
    --brass: #B08B5A;
    --blush: #C79A8B;
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  .page {
    background: var(--paper);
    color: var(--ink);
    font-family: 'Inter', -apple-system, sans-serif;
    line-height: 1.6;
    overflow-x: hidden;
    cursor: default;
  }
  .didone { font-family: 'Bodoni Moda', 'Playfair Display', Georgia, serif; }
  .mono { font-family: 'IBM Plex Mono', monospace; }

  .magnetic { display: inline-flex; transition: transform 0.25s cubic-bezier(0.2,0.9,0.3,1); }

  .cursor-ring {
    display: none; position: fixed; top: 0; left: 0; z-index: 200;
    width: 34px; height: 34px; border-radius: 50%;
    border: 1px solid var(--brass); pointer-events: none;
    transition: width 0.25s ease, height 0.25s ease, background 0.25s ease, border-color 0.25s ease;
  }
  .cursor-ring.cursor-active {
    width: 68px; height: 68px; background: rgba(176,139,90,0.12);
  }
  .cursor-label {
    position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
    font-family: 'IBM Plex Mono', monospace; font-size: 9.5px; letter-spacing: 0.1em;
    color: var(--ink); text-transform: uppercase;
  }

  .reveal { opacity: 0; transform: translateY(26px); transition: opacity 0.8s cubic-bezier(0.22,1,0.36,1), transform 0.8s cubic-bezier(0.22,1,0.36,1); }
  .reveal-in { opacity: 1; transform: translateY(0); }

  .plate-art { position: absolute; inset: 0; }
  .plate-art svg { width: 100%; height: 100%; display: block; transition: transform 0.7s cubic-bezier(0.22,1,0.36,1); }

  @media (prefers-reduced-motion: reduce) {
    * { animation: none !important; transition: none !important; }
  }
`;