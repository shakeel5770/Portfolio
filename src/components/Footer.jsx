import { navLinks, profile } from '../data/portfolio';
import { GithubIcon, LinkedinIcon, MailIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">{profile.name}</div>
          <p className="muted">{profile.role}. Building reliable software and intelligent solutions.</p>
        </div>
        <div>
          <h4>Quick links</h4>
          <ul>{navLinks.map((l) => <li key={l.id}><a href={`#${l.id}`}>{l.label}</a></li>)}</ul>
        </div>
        <div>
          <h4>Connect</h4>
          <div className="socials left">
            <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
            <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
            <a className="icon-btn" href={`mailto:${profile.email}`} aria-label="Email"><MailIcon /></a>
          </div>
          <p className="muted small">{profile.email}</p>
        </div>
      </div>
      <div className="container copyright">
        <span>&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
        <span>Built with React</span>
      </div>
    </footer>
  );
}
