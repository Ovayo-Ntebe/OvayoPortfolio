import React from "react";
import { ArrowUpRight, BookOpen, Code, Headphones, Mic2, Tv } from "lucide-react";
import { Magnetic, Reveal } from "../components/UI";
import profilePic from '../images/IMG_20260315_113854 (1).jpg';

const CURRENTLY = [
  { icon: Code, label: "Learning", value: "Rust & systems programming for high-performance NLP pipelines" },
  { icon: BookOpen, label: "Reading", value: "\"The Making of a Manager\" by Julie Zhuo — leading engineers, not just code" },
  { icon: Headphones, label: "Working on", value: "Expanding the Green Economy Toolkit to support isiNdebele and Sepedi" },
  { icon: Mic2, label: "Speaking", value: "Prepping a TEDx-style talk on AI equity in African languages" },
];

const MEDIA = [
  { org: "UJFM Radio", title: "Women in STEM Spotlight", date: "March 2025", icon: Mic2 },
  { org: "UJTV", title: "Student Innovator Series — VR in Healthcare", date: "November 2024", icon: Tv },
  { org: "UJFM Radio", title: "Golden Key Academic Hour", date: "August 2024", icon: Mic2 },
];

export default function About() {
  return (
    <div className="about-page">
      <style>{`
        .about-page { padding-top: 120px; }
        .about-hero { display: grid; grid-template-columns: 1fr 1.2fr; gap: 80px; padding: 100px 6vw 80px; max-width: 1400px; margin: 0 auto; align-items: center; }
        .about-photo-wrap { position: relative; }
        .about-photo { width: 100%; aspect-ratio: 4/5; background: var(--ivory); border-radius: 4px; display: flex; align-items: center; justify-content: center; color: var(--walnut); font-family: 'IBM Plex Mono', monospace; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; border: 1px solid rgba(176,139,90,0.3); overflow: hidden; }
        .about-photo img { width: 100%; height: 100%; object-fit: cover; }
        .about-photo-frame { position: absolute; inset: -12px; border: 1px solid var(--brass); border-radius: 4px; opacity: 0.4; pointer-events: none; transform: rotate(-1.5deg); }
        .about-hero-text h1 { font-family: 'Bodoni Moda', serif; font-weight: 600; font-size: clamp(42px, 6vw, 80px); margin: 0 0 24px; line-height: 1.05; }
        .about-hero-text .rule { height: 1px; width: 140px; background: var(--brass); margin: 0 0 28px; }
        .about-hero-text p { font-size: 17px; color: var(--walnut); max-width: 54ch; margin-bottom: 18px; line-height: 1.7; }
        .about-hero-text .lead { color: var(--ink); font-size: 19px; font-weight: 400; }

        .currently-section { background: var(--ivory); padding: 100px 6vw; }
        .currently-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 30px; max-width: 1200px; margin: 0 auto; }
        .currently-card { background: var(--paper); border: 1px solid rgba(176,139,90,0.25); border-radius: 4px; padding: 32px 28px; transition: transform 0.3s ease, box-shadow 0.3s ease; }
        .currently-card:hover { transform: translateY(-4px); box-shadow: 0 20px 40px -20px rgba(33,26,22,0.15); }
        .currently-icon { color: var(--brass); margin-bottom: 16px; }
        .currently-label { font-family: 'IBM Plex Mono', monospace; font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase; color: var(--brass); margin-bottom: 10px; }
        .currently-value { font-size: 15px; color: var(--ink); line-height: 1.6; }

        .media-section { padding: 100px 6vw; max-width: 1000px; margin: 0 auto; }
        .media-list { display: flex; flex-direction: column; gap: 0; }
        .media-item { display: grid; grid-template-columns: 50px 1fr 140px auto; align-items: center; gap: 24px; padding: 24px 0; border-top: 1px solid rgba(176,139,90,0.35); transition: background 0.25s; }
        .media-list .media-item:last-child { border-bottom: 1px solid rgba(176,139,90,0.35); }
        .media-item:hover { background: rgba(246,242,234,0.4); }
        .media-icon { color: var(--brass); }
        .media-org { font-family: 'IBM Plex Mono', monospace; font-size: 12px; color: var(--brass); text-transform: uppercase; letter-spacing: 0.1em; }
        .media-title { font-family: 'Bodoni Moda', serif; font-size: 20px; margin: 4px 0 0; }
        .media-date { font-family: 'IBM Plex Mono', monospace; font-size: 12px; color: var(--walnut); text-align: right; }
        .media-arrow { color: var(--walnut); opacity: 0; transition: opacity 0.25s, transform 0.25s; }
        .media-item:hover .media-arrow { opacity: 1; transform: translateX(4px); }

        .about-cta { text-align: center; padding: 100px 6vw; }
        .about-cta h2 { font-family: 'Bodoni Moda', serif; font-size: clamp(32px, 4vw, 52px); margin-bottom: 20px; }
        .about-cta p { color: var(--walnut); max-width: 50ch; margin: 0 auto 32px; }

        @media (max-width: 900px) {
          .about-hero { grid-template-columns: 1fr; gap: 40px; }
          .currently-grid { grid-template-columns: 1fr 1fr; }
          .media-item { grid-template-columns: 40px 1fr; gap: 12px; }
          .media-date, .media-arrow { display: none; }
        }
        @media (max-width: 600px) { .currently-grid { grid-template-columns: 1fr; } }
      `}</style>

      <div style={{ padding: '30px 6vw 0', maxWidth: 1400, margin: '0 auto' }}>
      <button 
        onClick={() => window.history.back()}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: '12px',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: 'var(--brass)',
          padding: '8px 0'
        }}
        className="mono"
        data-cursor="Back"
      >
        ← Back
      </button>
    </div>

      <div className="about-hero">
        <Reveal>
          <div className="about-photo-wrap">
            <div className="about-photo">
              <img src={profilePic} alt="Ovayo Ntebe" onError={(e) => { e.target.style.display='none'; e.target.parentElement.textContent='[Your Photo Here]'; }} />
            </div>
            <div className="about-photo-frame" />
          </div>
        </Reveal>
        <div className="about-hero-text">
          <Reveal delay={100}>
            <span className="eyebrow">Get my vibe</span>
            <h1 className="didone">Hi, I'm Ovayo.</h1>
            <div className="rule" />
            <p className="lead">
              I build technology that cares about people. Whether it's a VR experience for a child in pain 
              or an NLP platform that speaks South Africa's languages, I believe the best engineering is 
              deeply human.
            </p>
            <p>
              I'm a final-year BSc IT student at the University of Johannesburg, but my education has never 
              been limited to lecture halls. I've tutored 500+ students, mentored 300+ high-school girls 
              through iGEMS, and led products that generated real revenue before I graduated.
            </p>
            <p>
              My work sits at the intersection of AI and social impact — computer vision for public health, 
              natural language processing for economic inclusion, and immersive tech for paediatric care. 
              I don't just write code; I architect solutions to problems that keep me up at night.
            </p>
            <p>
              Outside of tech, you'll find me on UJFM discussing women in STEM, or hunting for the perfect 
              flat white in Johannesburg. I'm always open to conversations about AI equity, accessible 
              design, and the future of tech on the African continent.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="currently-section">
        <Reveal>
          <div style={{ maxWidth: 1200, margin: '0 auto 50px', padding: '0 6vw' }}>
            <span className="eyebrow">Right now</span>
            <h2 className="section-title">What I'm currently into</h2>
          </div>
        </Reveal>
        <div className="currently-grid">
          {CURRENTLY.map((item) => (
            <Reveal key={item.label} delay={100}>
              <div className="currently-card" data-cursor="Peek">
                <div className="currently-icon"><item.icon size={22} /></div>
                <div className="currently-label">{item.label}</div>
                <div className="currently-value">{item.value}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="media-section">
        <Reveal>
          <span className="eyebrow">Press & Media</span>
          <h2 className="section-title">Where you've heard me</h2>
        </Reveal>
        <div className="media-list">
          {MEDIA.map((m, i) => (
            <Reveal key={m.title} delay={i * 80}>
              <div className="media-item" data-cursor="Listen">
                <div className="media-icon"><m.icon size={18} /></div>
                <div>
                  <div className="media-org">{m.org}</div>
                  <div className="media-title">{m.title}</div>
                </div>
                <div className="media-date">{m.date}</div>
                <div className="media-arrow"><ArrowUpRight size={16} /></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

    <div className="philosophy-section" style={{ padding: '100px 6vw', maxWidth: 1000, margin: '0 auto' }}>
      <Reveal>
        <span className="eyebrow">My Philosophy</span>
        <h2 className="section-title">How I work</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginTop: '30px' }}>
          <div>
            <h3 style={{ fontFamily: "'Bodoni Moda', serif", fontSize: 24, marginBottom: 12 }}>Technical</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ padding: '12px 0', borderBottom: '1px solid rgba(176,139,90,0.2)', fontSize: 15, color: 'var(--walnut)' }}>
                <strong style={{ color: 'var(--ink)' }}>Clean Code:</strong> Readable, maintainable, and well-documented
              </li>
              <li style={{ padding: '12px 0', borderBottom: '1px solid rgba(176,139,90,0.2)', fontSize: 15, color: 'var(--walnut)' }}>
                <strong style={{ color: 'var(--ink)' }}>User-Centric:</strong> Build for real people, not just requirements
              </li>
              <li style={{ padding: '12px 0', fontSize: 15, color: 'var(--walnut)' }}>
                <strong style={{ color: 'var(--ink)' }}>Agile:</strong> Iterative development with continuous feedback
              </li>
            </ul>
          </div>
          <div>
            <h3 style={{ fontFamily: "'Bodoni Moda', serif", fontSize: 24, marginBottom: 12 }}>Values</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ padding: '12px 0', borderBottom: '1px solid rgba(176,139,90,0.2)', fontSize: 15, color: 'var(--walnut)' }}>
                <strong style={{ color: 'var(--ink)' }}>Impact:</strong> Technology should solve real problems
              </li>
              <li style={{ padding: '12px 0', borderBottom: '1px solid rgba(176,139,90,0.2)', fontSize: 15, color: 'var(--walnut)' }}>
                <strong style={{ color: 'var(--ink)' }}>Inclusion:</strong> Build for everyone, especially the underserved
              </li>
              <li style={{ padding: '12px 0', fontSize: 15, color: 'var(--walnut)' }}>
                <strong style={{ color: 'var(--ink)' }}>Curiosity:</strong> Never stop learning and questioning
              </li>
            </ul>
          </div>
        </div>
      </Reveal>
    </div>

      <div className="about-cta">
        <Reveal>
          <h2 className="didone">Want the full story?</h2>
          <p>Download my CV for the complete timeline, or reach out if you want to collaborate on something meaningful.</p>
          <div className="hero-actions" style={{ justifyContent: 'center' }}>
            <Magnetic as="a" href="/cv-ovayo-ntebe.pdf" className="btn solid" data-cursor="Download" download>
              Download CV <ArrowUpRight size={14} />
            </Magnetic>
            <Magnetic as="a" href="mailto:ntebeovayo16@gmail.com" className="btn" data-cursor="Email">
              Say Hello
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </div>
  );
}