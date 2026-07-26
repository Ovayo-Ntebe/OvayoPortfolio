import React, { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { Magnetic, Reveal, PlaceholderArt } from "../components/UI";
import { getProjectBySlug, getAdjacentProjects } from "../data/projects";

export default function ProjectDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = getProjectBySlug(slug);
  const { prev, next } = getAdjacentProjects(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div style={{ padding: '200px 6vw', textAlign: 'center' }}>
        <h1 className="didone" style={{ fontSize: 48 }}>Project not found</h1>
        <button className="btn" onClick={() => navigate("/")} style={{ marginTop: 30 }}>Back Home</button>
      </div>
    );
  }

  return (
    <div className="project-detail">
      <style>{`
        .project-detail { padding-top: 100px; }
        .pd-hero { padding: 60px 6vw 40px; max-width: 1200px; margin: 0 auto; }
        .pd-hero-eyebrow { font-family: 'IBM Plex Mono', monospace; font-size: 12px; letter-spacing: 0.15em; text-transform: uppercase; color: var(--brass); margin-bottom: 16px; display: flex; align-items: center; gap: 12px; }
        .pd-hero-eyebrow button { background: none; border: none; cursor: pointer; font-family: inherit; font-size: inherit; color: var(--walnut); text-transform: uppercase; letter-spacing: inherit; padding: 0; }
        .pd-hero-eyebrow button:hover { color: var(--brass); }
        .pd-hero h1 { font-family: 'Bodoni Moda', serif; font-weight: 600; font-size: clamp(36px, 5vw, 64px); margin: 0 0 20px; line-height: 1.1; }
        .pd-hero-meta { display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 40px; }
        .pd-hero-meta span { font-family: 'IBM Plex Mono', monospace; font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; background: rgba(176,139,90,0.12); color: var(--ink); padding: 6px 14px; border-radius: 20px; }

        .pd-hero-visual { width: 100%; height: clamp(300px, 50vw, 600px); background: var(--ivory); border-radius: 4px; overflow: hidden; position: relative; margin-bottom: 60px; border: 1px solid rgba(176,139,90,0.2); }
        .pd-hero-visual .plate-art { position: absolute; inset: 0; }
        .pd-hero-visual .plate-art svg { width: 100%; height: 100%; }

        .pd-body { max-width: 800px; margin: 0 auto; padding: 0 6vw 80px; }
        .pd-section { margin-bottom: 56px; }
        .pd-section h3 { font-family: 'Bodoni Moda', serif; font-size: 24px; margin: 0 0 16px; }
        .pd-section p { font-size: 16px; color: var(--walnut); line-height: 1.75; margin: 0; }

        .pd-links { display: flex; gap: 14px; margin-top: 40px; }
        .pd-links a { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; border: 1px solid var(--ink); border-radius: 40px; padding: 13px 24px; color: var(--ink); text-decoration: none; transition: background 0.25s; }
        .pd-links a:hover { background: var(--ivory); }

        .pd-gallery { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin: 40px 0 60px; }
        .pd-gallery-item { aspect-ratio: 16/10; background: var(--ivory); border-radius: 4px; border: 1px solid rgba(176,139,90,0.2); display: flex; align-items: center; justify-content: center; color: var(--walnut); font-family: 'IBM Plex Mono', monospace; font-size: 11px; text-transform: uppercase; overflow: hidden; }
        .pd-gallery-item img { width: 100%; height: 100%; object-fit: cover; }

        .pd-nav { border-top: 1px solid rgba(176,139,90,0.35); display: grid; grid-template-columns: 1fr 1fr; }
        .pd-nav-item { padding: 50px 6vw; text-decoration: none; color: inherit; transition: background 0.3s; display: flex; flex-direction: column; gap: 8px; }
        .pd-nav-item:hover { background: var(--ivory); }
        .pd-nav-item.next { text-align: right; align-items: flex-end; border-left: 1px solid rgba(176,139,90,0.35); }
        .pd-nav-item span { font-family: 'IBM Plex Mono', monospace; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--brass); }
        .pd-nav-item h4 { font-family: 'Bodoni Moda', serif; font-size: 22px; margin: 0; }
        .pd-nav-item p { font-size: 13px; color: var(--walnut); margin: 0; max-width: 300px; }

        @media (max-width: 700px) {
          .pd-nav { grid-template-columns: 1fr; }
          .pd-nav-item.next { border-left: none; border-top: 1px solid rgba(176,139,90,0.35); text-align: left; align-items: flex-start; }
          .pd-gallery { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="pd-hero">
        <div className="pd-hero-eyebrow">
          <button onClick={() => navigate("/#work")}>← Back to Work</button>
          <span>/</span>
          <span>Project N°{project.n}</span>
        </div>
        <Reveal>
          <h1>{project.title}</h1>
          <div className="pd-hero-meta">
            {project.stack.map((s) => <span key={s}>{s}</span>)}
          </div>
        </Reveal>
      </div>

      <div className="pd-hero-visual">
        <PlaceholderArt variant={project.art} />
      </div>

      <div className="pd-body">
        <Reveal><div className="pd-section"><h3>The Problem</h3><p>{project.problem}</p></div></Reveal>
        <Reveal delay={80}><div className="pd-section"><h3>The Approach</h3><p>{project.approach}</p></div></Reveal>
        <Reveal delay={160}><div className="pd-section"><h3>The Outcome</h3><p>{project.outcome}</p></div></Reveal>

        {project.gallery && project.gallery.length > 0 && (
          <Reveal>
            <div className="pd-section">
              <h3>Gallery</h3>
              <div className="pd-gallery">
                {project.gallery.map((_, i) => (
                  <div key={i} className="pd-gallery-item">
                    <img src={`/projects/${project.slug}-${i + 1}.jpg`} alt={`${project.title} screenshot ${i + 1}`} onError={(e) => { e.target.style.display='none'; e.target.parentElement.textContent=`Screenshot ${i + 1}`; }} />
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        )}

        {project.links && project.links.length > 0 && (
          <div className="pd-links">
            {project.links.map((link) => (
              <Magnetic as="a" key={link.label} href={link.url} target="_blank" rel="noreferrer" data-cursor="Open">
                {link.label} <ExternalLink size={13} />
              </Magnetic>
            ))}
          </div>
        )}
      </div>

      <div className="pd-nav">
        <Link to={`/work/${prev.slug}`} className="pd-nav-item" data-cursor="Prev">
          <span><ArrowLeft size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} /> Previous</span>
          <h4>{prev.title}</h4>
          <p>{prev.shortDesc}</p>
        </Link>
        <Link to={`/work/${next.slug}`} className="pd-nav-item next" data-cursor="Next">
          <span>Next <ArrowRight size={14} style={{ verticalAlign: 'middle', marginLeft: 6 }} /></span>
          <h4>{next.title}</h4>
          <p>{next.shortDesc}</p>
        </Link>
      </div>
    </div>
  );
}