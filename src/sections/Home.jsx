import Reveal from '../components/Reveal';
import { profile } from '../data/portfolio';

export default function Home() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div>
          <Reveal from="left"><span className="eyebrow">Hello, I am</span></Reveal>
          <Reveal from="left" delay={120}><h1 className="gradient-text">{profile.name}</h1></Reveal>
          <Reveal from="left" delay={240}><p className="role">{profile.role}</p></Reveal>
          <Reveal from="left" delay={360}><p className="lead">{profile.intro}</p></Reveal>
          <Reveal from="left" delay={480} className="actions">
            <a href="#projects" className="btn">View my work</a>
            <a href="#contact" className="btn btn-ghost">Contact me</a>
          </Reveal>
        </div>
        <Reveal from="right" delay={200} className="photo-col">
          <div className="photo-wrap"><img src={profile.photo} alt={profile.name} /></div>
        </Reveal>
      </div>
    </section>
  );
}
