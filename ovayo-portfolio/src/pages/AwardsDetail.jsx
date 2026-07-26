import React, { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Magnetic, Reveal } from "../components/UI";
import { AWARDS } from "../data/awards";

export default function AwardsDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const awardIndex = AWARDS.findIndex(a => a.n === id);
  const award = AWARDS[awardIndex];
  const prevAward = AWARDS[(awardIndex - 1 + AWARDS.length) % AWARDS.length];
  const nextAward = AWARDS[(awardIndex + 1) % AWARDS.length];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!award) {
    return (
      <div style={{ padding: '200px 6vw', textAlign: 'center' }}>
        <h1 className="didone" style={{ fontSize: 48 }}>Award not found</h1>
        <button className="btn" onClick={() => navigate("/#awards")} style={{ marginTop: 30 }}>Back to Awards</button>
      </div>
    );
  }

  return (
    <div className="awards-detail">
      <style>{`
        .awards-detail { padding-top: 100px; }
        .ad-hero { padding: 60px 6vw 40px; max-width: 900px; margin: 0 auto; }
        .ad-hero-eyebrow { 
          font-family: 'IBM Plex Mono', monospace; 
          font-size: 12px; 
          letter-spacing: 0.15em; 
          text-transform: uppercase; 
          color: var(--brass); 
          margin-bottom: 16px; 
          display: flex; 
          align-items: center; 
          gap: 12px; 
        }
        .ad-hero-eyebrow button { 
          background: none; 
          border: none; 
          cursor: pointer; 
          font-family: inherit; 
          font-size: inherit; 
          color: var(--walnut); 
          text-transform: uppercase; 
          letter-spacing: inherit; 
          padding: 0; 
        }
        .ad-hero-eyebrow button:hover { color: var(--brass); }
        
        .ad-badge { 
          display: inline-block; 
          background: var(--ivory); 
          border: 1px solid rgba(176,139,90,0.3);
          padding: 12px 24px; 
          border-radius: 4px;
          margin-bottom: 30px;
        }
        .ad-badge .year { 
          font-family: 'IBM Plex Mono', monospace; 
          font-size: 14px; 
          color: var(--brass);
          margin-right: 16px;
        }
        .ad-badge .category { 
          font-family: 'IBM Plex Mono', monospace; 
          font-size: 11px; 
          letter-spacing: 0.1em; 
          text-transform: uppercase; 
          color: var(--walnut);
          background: rgba(176,139,90,0.12);
          padding: 4px 12px;
          border-radius: 20px;
        }
        
        .ad-hero h1 { 
          font-family: 'Bodoni Moda', serif; 
          font-weight: 600; 
          font-size: clamp(36px, 5vw, 56px); 
          margin: 0 0 12px; 
          line-height: 1.1; 
        }
        .ad-hero .org { 
          font-size: 18px; 
          color: var(--walnut); 
          margin-bottom: 30px;
          font-weight: 400;
        }
        
        .ad-body { 
          max-width: 760px; 
          margin: 0 auto; 
          padding: 0 6vw 80px; 
        }
        .ad-story { 
          font-size: 17px; 
          line-height: 1.8; 
          color: var(--ink);
          padding: 40px 0 20px;
          border-top: 1px solid rgba(176,139,90,0.35);
        }
        .ad-story p { margin: 0 0 20px; }
        .ad-story p:last-child { margin: 0; }
        
        .ad-nav { 
          border-top: 1px solid rgba(176,139,90,0.35); 
          display: grid; 
          grid-template-columns: 1fr 1fr; 
          margin-top: 60px;
        }
        .ad-nav-item { 
          padding: 50px 6vw; 
          text-decoration: none; 
          color: inherit; 
          transition: background 0.3s; 
          display: flex; 
          flex-direction: column; 
          gap: 8px; 
        }
        .ad-nav-item:hover { background: var(--ivory); }
        .ad-nav-item.next { 
          text-align: right; 
          align-items: flex-end; 
          border-left: 1px solid rgba(176,139,90,0.35); 
        }
        .ad-nav-item span { 
          font-family: 'IBM Plex Mono', monospace; 
          font-size: 11px; 
          letter-spacing: 0.1em; 
          text-transform: uppercase; 
          color: var(--brass); 
        }
        .ad-nav-item h4 { 
          font-family: 'Bodoni Moda', serif; 
          font-size: 20px; 
          margin: 0; 
        }
        .ad-nav-item p { 
          font-size: 13px; 
          color: var(--walnut); 
          margin: 0; 
          max-width: 300px; 
        }

        @media (max-width: 700px) {
          .ad-nav { grid-template-columns: 1fr; }
          .ad-nav-item.next { 
            border-left: none; 
            border-top: 1px solid rgba(176,139,90,0.35); 
            text-align: left; 
            align-items: flex-start; 
          }
          .ad-badge { 
            display: flex; 
            flex-direction: column; 
            gap: 8px; 
            align-items: flex-start;
          }
        }
      `}</style>

      <div className="ad-hero">
        <div className="ad-hero-eyebrow">
          <button onClick={() => navigate("/#awards")}>← Back to Awards</button>
          <span>/</span>
          <span>Award N°{award.n}</span>
        </div>
        
        <Reveal>
          <div className="ad-badge">
            <span className="year">{award.year}</span>
            <span className="category">{award.category}</span>
          </div>
          
          <h1>{award.title}</h1>
          <div className="org">{award.org}</div>
        </Reveal>
      </div>

      <div className="ad-body">
        <Reveal delay={80}>
          <div className="ad-story">
            <p>{award.story}</p>
          </div>
        </Reveal>

        <div className="ad-nav">
          <Link to={`/awards/${prevAward.n}`} className="ad-nav-item" data-cursor="Prev">
            <span><ArrowLeft size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} /> Previous</span>
            <h4>{prevAward.title}</h4>
            <p>{prevAward.org}</p>
          </Link>
          <Link to={`/awards/${nextAward.n}`} className="ad-nav-item next" data-cursor="Next">
            <span>Next <ArrowRight size={14} style={{ verticalAlign: 'middle', marginLeft: 6 }} /></span>
            <h4>{nextAward.title}</h4>
            <p>{nextAward.org}</p>
          </Link>
        </div>
      </div>
    </div>
  );
}