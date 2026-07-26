import React, { useRef, useEffect, useState, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const SECTIONS = [
  { id: "work", label: "Work", path: "/" },
  { id: "about", label: "About", path: "/about" },  // Points to About page
  { id: "experience", label: "Experience", path: "/" },
  { id: "awards", label: "Awards", path: "/" },
  { id: "contact", label: "Contact", path: "/" },
];

export default function Nav() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const isAbout = location.pathname === "/about";

  const [active, setActive] = useState("work");
  const navRef = useRef(null);
  const btnRefs = useRef({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  // Set active based on current page
  useEffect(() => {
    if (isAbout) {
      setActive("about");
    } else if (isHome) {
      setActive("work"); // Default to work on homepage
    }
  }, [isHome, isAbout]);

  useEffect(() => {
    // Only run intersection observer on the homepage
    if (!isHome) {
      setIndicator({ left: 0, width: 0 });
      return;
    }
    
    const observers = SECTIONS.map(({ id }) => {
      // Skip about since it's not on the homepage
      if (id === "about") return null;
      
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { threshold: 0.35, rootMargin: "-15% 0px -55% 0px" }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o && o.disconnect());
  }, [isHome]);

  const updateIndicator = useCallback(() => {
    const btn = btnRefs.current[active];
    const nav = navRef.current;
    if (btn && nav && (isHome || isAbout)) {
      const bRect = btn.getBoundingClientRect();
      const nRect = nav.getBoundingClientRect();
      setIndicator({ left: bRect.left - nRect.left, width: bRect.width });
    }
  }, [active, isHome, isAbout]);

  useEffect(() => {
    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [updateIndicator]);

  const handleClick = (id) => {
    const section = SECTIONS.find(s => s.id === id);
    
    if (id === "about") {
      // Navigate to About page
      navigate("/about");
    } else if (isHome) {
      // Scroll on homepage
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      // Navigate to homepage with hash
      navigate(`/#${id}`);
    }
  };

  return (
    <nav className="nav" ref={navRef}>
      <div className="nav-indicator" style={{ left: indicator.left, width: indicator.width }} />
      {SECTIONS.map((s) => (
        <button
          key={s.id}
          ref={(el) => (btnRefs.current[s.id] = el)}
          className={active === s.id ? "active" : ""}
          data-cursor="Go"
          onClick={() => handleClick(s.id)}
        >
          {s.label}
        </button>
      ))}
    </nav>
  );
}



/*import React, { useRef, useEffect, useState, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const SECTIONS = [
  { id: "work", label: "Work" },
  { id: "about", label: "About", path: "/about" },
  { id: "experience", label: "Experience" },
  { id: "awards", label: "Awards" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

  const [active, setActive] = useState("work");
  const navRef = useRef(null);
  const btnRefs = useRef({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  useEffect(() => {
    if (!isHome) {
      setIndicator({ left: 0, width: 0 });
      return;
    }
    const observers = SECTIONS.map(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { threshold: 0.35, rootMargin: "-15% 0px -55% 0px" }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o && o.disconnect());
  }, [isHome]);

  const updateIndicator = useCallback(() => {
    if (!isHome) return;
    const btn = btnRefs.current[active];
    const nav = navRef.current;
    if (btn && nav) {
      const bRect = btn.getBoundingClientRect();
      const nRect = nav.getBoundingClientRect();
      setIndicator({ left: bRect.left - nRect.left, width: bRect.width });
    }
  }, [active, isHome]);

  useEffect(() => {
    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [updateIndicator]);

  const handleClick = (id) => {
    if (isHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`/#${id}`);
    }
  };

  return (
    <nav className="nav" ref={navRef}>
      <div className="nav-indicator" style={{ left: indicator.left, width: indicator.width }} />
      {SECTIONS.map((s) => (
        <button
          key={s.id}
          ref={(el) => (btnRefs.current[s.id] = el)}
          className={isHome && active === s.id ? "active" : ""}
          data-cursor="Go"
          onClick={() => handleClick(s.id)}
        >
          {s.label}
        </button>
      ))}
    </nav>
  );
} */