import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { Magnetic, Reveal, PlaceholderArt, LinkedinIcon } from "../components/UI";
import { PROJECTS } from "../data/projects";
import { AWARDS as AWARDS_DATA } from "../data/awards";

const EXPERIENCE = [
  {
    range: "2024 — 2026",
    role: "Project Manager & Senior Team Member",
    org: "GritLab & Machines With Minds",
    points: [
      "Led the Green Economy Toolkit, a multilingual NLP platform for the National Business Initiative.",
      "Contributed to a sentiment-analysis project for Telkom; built curricula for MGSLG.",
      "Supported consulting engagements for Absa CIB, Huawei, and SACNASP.",
    ],
  },
  {
    range: "2024 — 2026",
    role: "Junior Developer & Research Assistant",
    org: "UJ Johannesburg Business School",
    points: [
      "Managed the UJ DSA Learn & Earn platform, generating over R2m annually.",
      "Built a chatbot for the UJ Master of Public Health programme.",
      "Tutored Python to 500+ students across a structured bootcamp.",
    ],
  },
  {
    range: "2022",
    role: "Software Developer Intern",
    org: "Jendamark Automation",
    points: [
      "Configured custom learning devices for underprivileged high school students.",
      "Discovered a hacking vulnerability that led to stricter safeguards.",
    ],
  },
];

const TICKER_ITEMS = [
  "PYTHON", "REACT", "AI / NLP", "JAVA", "UNITY", "C#", "MONGODB", "SCRUM", "COMPUTER VISION", "ASP.NET",
];

export default function Portfolio() {
  const navigate = useNavigate();
  const location = useLocation();
  const [ruleIn, setRuleIn] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setRuleIn(true), 300);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 150);
    }
  }, [location]);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <style>{`
        .masthead { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 140px 6vw 80px; }
        .kicker { font-family: 'IBM Plex Mono', monospace; font-style: italic; font-size: 13px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--brass); margin-bottom: 22px; }
        .masthead h1 { font-family: 'Bodoni Moda', serif; font-weight: 600; font-size: clamp(56px, 11vw, 150px); letter-spacing: -0.01em; margin: 0; line-height: 0.98; }
        .rule { height: 1px; width: 220px; background: var(--brass); margin: 34px auto 30px; transform: scaleX(0); transform-origin: center; transition: transform 1.1s cubic-bezier(0.22,1,0.36,1); }
        .rule.in { transform: scaleX(1); }
        .dek { font-size: 16.5px; color: var(--walnut); max-width: 48ch; margin: 0 auto 42px; }
        .hero-actions { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }
        .btn { font-size: 12.5px; letter-spacing: 0.06em; text-transform: uppercase; padding: 15px 30px; border-radius: 40px; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; border: 1px solid var(--ink); background: transparent; color: var(--ink); transition: background 0.25s, color 0.25s; text-decoration: none; }
        .btn.solid { background: var(--ink); color: var(--paper); }
        .btn.solid:hover { background: var(--brass); border-color: var(--brass); }
        .btn:not(.solid):hover { background: var(--ivory); }

        section { padding: 130px 6vw; }
        .section-ivory { background: var(--ivory); }
        .eyebrow { font-family: 'IBM Plex Mono', monospace; font-size: 11.5px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--brass); display: block; margin-bottom: 16px; }
        h2.section-title { font-family: 'Bodoni Moda', serif; font-weight: 600; font-size: clamp(32px, 4vw, 56px); margin: 0 0 50px; }

        .plate-grid { display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 220px; gap: 22px; }
        .plate { position: relative; border-radius: 4px; overflow: hidden; cursor: pointer; }
        .plate.tall { grid-row: span 2; }
        .plate.wide { grid-column: span 2; }
        .plate:hover .plate-art svg { transform: scale(1.06); }
        .plate-n { position: absolute; top: 16px; left: 16px; font-family: 'IBM Plex Mono', monospace; font-size: 11px; letter-spacing: 0.1em; color: var(--paper); background: rgba(33,26,22,0.55); padding: 4px 10px; border-radius: 20px; backdrop-filter: blur(6px); }
        .plate-caption { position: absolute; left: 0; right: 0; bottom: 0; padding: 20px 22px 22px; background: rgba(255,255,255,0.6); backdrop-filter: blur(16px) saturate(160%); border-top: 1px solid rgba(176,139,90,0.4); transform: translateY(78%); transition: transform 0.45s cubic-bezier(0.22,1,0.36,1); overflow: hidden; }
        .plate:hover .plate-caption { transform: translateY(0); }
        .plate-caption::before { content: ''; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(115deg, transparent 40%, rgba(255,255,255,0.7) 50%, transparent 60%); transform: translateX(-120%); transition: transform 0.9s ease; }
        .plate:hover .plate-caption::before { transform: translateX(120%); }
        .plate-tag { font-family: 'IBM Plex Mono', monospace; font-size: 10.5px; letter-spacing: 0.06em; text-transform: uppercase; color: var(--brass); }
        .plate-title { font-family: 'Bodoni Moda', serif; font-size: 18px; margin: 6px 0 6px; color: var(--ink); }
        .plate-desc { font-size: 12.5px; color: var(--walnut); margin-bottom: 10px; display: none; }
        .plate:hover .plate-desc { display: block; }
        .plate-stack { display: flex; gap: 6px; flex-wrap: wrap; }
        .plate-chip { font-size: 10px; font-family: 'IBM Plex Mono', monospace; background: rgba(176,139,90,0.15); color: var(--ink); padding: 3px 9px; border-radius: 20px; }

        .marquee-wrap { padding: 46px 0; border-top: 1px solid rgba(176,139,90,0.35); border-bottom: 1px solid rgba(176,139,90,0.35); overflow: hidden; }
        .marquee-track { display: flex; gap: 60px; width: max-content; animation: scroll-left 26s linear infinite; }
        .marquee-track span { font-family: 'Bodoni Moda', serif; font-size: 28px; color: var(--ink); opacity: 0.85; white-space: nowrap; }
        .marquee-track span.dot { color: var(--brass); font-family: 'Inter'; }
        @keyframes scroll-left { from { transform: translateX(0); } to { transform: translateX(-50%); } }

        .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 70px; }
        .about-grid p { font-size: 16.5px; color: var(--walnut); margin-bottom: 18px; max-width: 52ch; }
        .stat-list { display: flex; flex-direction: column; gap: 22px; }
        .stat-row { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1px solid rgba(176,139,90,0.35); padding-bottom: 16px; }
        .stat-num { font-family: 'Bodoni Moda', serif; font-size: 34px; }
        .stat-label { font-family: 'IBM Plex Mono', monospace; font-size: 11.5px; letter-spacing: 0.05em; text-transform: uppercase; color: var(--walnut); text-align: right; }

        .exp-list { max-width: 820px; margin: 0 auto; }
        .exp-item { padding: 34px 0; border-top: 1px solid rgba(176,139,90,0.35); display: grid; grid-template-columns: 150px 1fr; gap: 30px; }
        .exp-list .exp-item:last-child { border-bottom: 1px solid rgba(176,139,90,0.35); }
        .exp-range { font-family: 'IBM Plex Mono', monospace; font-size: 12.5px; color: var(--brass); }
        .exp-role { font-family: 'Bodoni Moda', serif; font-size: 22px; margin: 0 0 4px; }
        .exp-org { font-size: 13.5px; color: var(--walnut); margin-bottom: 14px; }
        .exp-item ul { margin: 0; padding-left: 18px; }
        .exp-item li { font-size: 14.5px; color: var(--ink); opacity: 0.82; margin-bottom: 6px; }

        .award-list { max-width: 760px; margin: 0 auto; }
        .award-row { display: grid; grid-template-columns: 50px 110px 1fr auto; align-items: baseline; gap: 20px; padding: 20px 0; border-top: 1px solid rgba(176,139,90,0.35); cursor: pointer; transition: background 0.25s; }
        .award-list .award-row:last-child { border-bottom: 1px solid rgba(176,139,90,0.35); }
        .award-row:hover { background: rgba(246,242,234,0.4); }
        .award-n { font-family: 'IBM Plex Mono', monospace; color: var(--brass); font-size: 13px; }
        .award-year { font-family: 'IBM Plex Mono', monospace; color: var(--walnut); font-size: 13px; }
        .award-title { font-family: 'Bodoni Moda', serif; font-size: 19px; }
        .award-org { font-size: 12.5px; color: var(--walnut); text-align: right; }

        .contact { text-align: center; }
        .contact h2 { font-family: 'Bodoni Moda', serif; font-size: clamp(34px, 5vw, 64px); margin-bottom: 22px; }
        .contact p { color: var(--walnut); max-width: 46ch; margin: 0 auto 38px; }
        .contact-links { display: flex; justify-content: center; gap: 16px; flex-wrap: wrap; }
        .contact-link { display: inline-flex; align-items: center; gap: 9px; font-size: 13px; border: 1px solid var(--ink); border-radius: 40px; padding: 13px 22px; color: var(--ink); text-decoration: none; transition: background 0.25s; }
        .contact-link:hover { background: var(--ivory); }

        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr; }
          .plate-grid { grid-template-columns: 1fr 1fr; grid-auto-rows: 180px; }
          .plate.tall, .plate.wide { grid-column: span 1; grid-row: span 1; }
          .exp-item, .award-row { grid-template-columns: 1fr; gap: 6px; }
          .award-org { text-align: left; }
        }
      `}</style>

      <header className="masthead">
        <div className="kicker">the software engineer issue — vol. 2026</div>
        <h1 className="didone">OVAYO NTEBE</h1>
        <div className={`rule ${ruleIn ? "in" : ""}`} />
        <p className="dek">
          Software engineer and AI builder crafting socially driven technology —
          from computer vision to NLP platforms to VR for paediatric care.
        </p>
        <div className="hero-actions">
          <Magnetic as="button" className="btn solid" data-cursor="View" onClick={() => scrollTo("work")}>
            View Work <ArrowUpRight size={14} />
          </Magnetic>
          <Magnetic as="button" className="btn" data-cursor="Say hi" onClick={() => scrollTo("contact")}>
            Get in Touch
          </Magnetic>
        </div>
      </header>

      <section id="work">
        <Reveal>
          <span className="eyebrow">N° 01 — 04</span>
          <h2 className="section-title">Selected Work</h2>
        </Reveal>
        <div className="plate-grid">
          {PROJECTS.map((p) => (
            <div className={`plate ${p.size}`} key={p.slug} data-cursor="View" onClick={() => navigate(`/work/${p.slug}`)}>
              <PlaceholderArt variant={p.art} />
              <span className="plate-n">N°{p.n}</span>
              <div className="plate-caption">
                <span className="plate-tag">{p.tag}</span>
                <div className="plate-title">{p.title}</div>
                <p className="plate-desc">{p.shortDesc}</p>
                <div className="plate-stack">
                  {p.stack.map((s) => <span className="plate-chip" key={s}>{s}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="marquee-wrap">
        <div className="marquee-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((t, i) => (
            <React.Fragment key={i}>
              <span>{t}</span>
              <span className="dot">·</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      <section id="about" className="section-ivory">
        <Reveal>
          <span className="eyebrow">Profile</span>
          <h2 className="section-title">Academic excellence, applied</h2>
        </Reveal>
        <div className="about-grid">
          <Reveal delay={80}>
            <p>Final-year BSc IT student in Computer Science & Informatics at the University of Johannesburg, recognised through the UJenius Club and Golden Key. Twelve of seventeen modules passed with distinction.</p>
            <p>Beyond the classroom: leading cross-functional teams, tutoring 500+ students, and three years mentoring at iGEMS — work honoured with GritLab's Female GRITer of the Year.</p>
             <div style={{ marginTop: '24px' }}>
        <Magnetic as="button" 
          className="btn" 
          data-cursor="Read More" 
          onClick={() => navigate("/about")}
        >
          Read More About Me <ArrowUpRight size={14} />
        </Magnetic>
      </div>
          </Reveal>
          <Reveal delay={160}>
            <div className="stat-list">
              <div className="stat-row"><span className="stat-num didone">97%</span><span className="stat-label">Top mark, Informatics</span></div>
              <div className="stat-row"><span className="stat-num didone">500+</span><span className="stat-label">Students mentored</span></div>
              <div className="stat-row"><span className="stat-num didone">R2m+</span><span className="stat-label">Annual revenue, UJ DSA</span></div>
              <div className="stat-row"><span className="stat-num didone">300+</span><span className="stat-label">Girls introduced to STEM</span></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="experience">
        <Reveal>
          <span className="eyebrow">Career</span>
          <h2 className="section-title">Where I've built things</h2>
        </Reveal>
        <div className="exp-list">
          {EXPERIENCE.map((item, i) => (
            <Reveal key={item.role} delay={i * 90}>
              <div className="exp-item">
                <div className="exp-range mono">{item.range}</div>
                <div>
                  <h3 className="exp-role">{item.role}</h3>
                  <div className="exp-org">{item.org}</div>
                  <ul>{item.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="awards" className="section-ivory">
        <Reveal>
          <span className="eyebrow">Recognition</span>
          <h2 className="section-title">Awards & Leadership</h2>
        </Reveal>
        <div className="award-list">
          {AWARDS_DATA.map((a, i) => (
            <Reveal key={a.title} delay={i * 60}>
              <div className="award-row" onClick={() => navigate(`/awards/${a.n}`)} data-cursor="Read">
                <span className="award-n">N°{a.n}</span>
                <span className="award-year">{a.year}</span>
                <span className="award-title">{a.title}</span>
                <span className="award-org">{a.org}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="contact" className="contact">
        <Reveal>
          <h2 className="didone">Let's build something impactful.</h2>
          <p>Open to software engineering and AI roles, collaborations, and speaking opportunities.</p>
          <div className="contact-links">
            <Magnetic as="a" className="contact-link" href="mailto:ntebeovayo16@gmail.com" data-cursor="Email">
              <Mail size={15} /> ntebeovayo16@gmail.com
            </Magnetic>
            <Magnetic as="a" className="contact-link" href="tel:0814285656" data-cursor="Call">
              <Phone size={15} /> 081 428 5656
            </Magnetic>
            <Magnetic as="a" className="contact-link" href="https://linkedin.com/in/ovayo-ntebe-1a9340248" target="_blank" rel="noreferrer" data-cursor="Connect">
              <LinkedinIcon /> LinkedIn
            </Magnetic>
          </div>
        </Reveal>
      </section>
    </>
  );
}