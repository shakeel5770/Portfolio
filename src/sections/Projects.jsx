import Reveal from '../components/Reveal';
import { projects } from '../data/portfolio';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal className="section-head"><span className="eyebrow">My work</span><h2>Projects</h2></Reveal>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <Reveal key={p.title} from={i % 2 ? 'right' : 'left'} delay={(i % 2) * 120}>
              <article className="card project-card">
                <span className="tag">{p.type}</span>
                <h3>{p.title}</h3>
                <p className="muted">{p.description}</p>
                <div className="chips">{p.tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                {(p.link || p.code) && (
                  <div className="project-links">
                    {p.link && <a href={p.link} target="_blank" rel="noreferrer">Live demo</a>}
                    {p.code && <a href={p.code} target="_blank" rel="noreferrer">Source code</a>}
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
