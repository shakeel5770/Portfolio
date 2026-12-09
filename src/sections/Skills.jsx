import Reveal from '../components/Reveal';
import { skills } from '../data/portfolio';

export default function Skills() {
  return (
    <section id="skills" className="section alt">
      <div className="container">
        <Reveal className="section-head"><span className="eyebrow">What I work with</span><h2>Skills</h2></Reveal>
        <div className="skills-grid">
          {skills.map((group, i) => (
            <Reveal key={group.title} from={i % 2 ? 'right' : 'left'} delay={(i % 3) * 120}>
              <div className="card skill-card">
                <h3>{group.title}</h3>
                <div className="chips">{group.items.map((s) => <span key={s} className="chip">{s}</span>)}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
