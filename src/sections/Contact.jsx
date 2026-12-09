import { useState } from 'react';
import Reveal from '../components/Reveal';
import { GithubIcon, LinkedinIcon, MailIcon, PhoneIcon, PinIcon } from '../components/Icons';
import { profile } from '../data/portfolio';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  // GitHub Pages has no server, so the form opens the visitor's email app with the message filled in
  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const info = [
    { icon: <MailIcon />, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: <PhoneIcon />, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    { icon: <PinIcon />, label: 'Location', value: profile.location },
  ];

  return (
    <section id="contact" className="section alt">
      <div className="container">
        <Reveal className="section-head"><span className="eyebrow">Get in touch</span><h2>Contact me</h2></Reveal>
        <div className="contact-grid">
          <Reveal from="left">
            <p className="muted">Have a project, an idea or a question? Send me a message and I will get back to you.</p>
            <ul className="info-list">
              {info.map((i) => (
                <li key={i.label}>
                  <span className="info-icon">{i.icon}</span>
                  <div><div className="small muted">{i.label}</div>{i.href ? <a href={i.href}>{i.value}</a> : <span>{i.value}</span>}</div>
                </li>
              ))}
            </ul>
            <div className="socials left">
              <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
              <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
            </div>
          </Reveal>

          <Reveal from="right">
            <form className="card form" onSubmit={submit}>
              <label>Your name<input required value={form.name} onChange={set('name')} placeholder="Your name" /></label>
              <label>Your email<input required type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" /></label>
              <label>Message<textarea required rows="5" value={form.message} onChange={set('message')} placeholder="How can I help you?" /></label>
              <button className="btn" type="submit">Send message</button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
