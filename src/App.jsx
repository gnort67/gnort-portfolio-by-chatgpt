import { useEffect, useRef, useState } from "react";
import { ArrowRight, Code2, Layers3, Database, Smartphone, Github, Mail, Sparkles } from "./components/Icons";
import Topbar from "./components/Topbar";
import ProjectCard from "./components/ProjectCard";
import SettingsSheet from "./components/SettingsSheet";
import BottomNav from "./components/BottomNav";
import { useApp } from "./context/AppContext";

function App() {
  const { t } = useApp();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [cursor, setCursor] = useState({x: 0, y: 0});
  const heroRef = useRef(null);

  useEffect(() => {
    const move = e => setCursor({x: e.clientX, y: e.clientY});
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <>
      <div className="cursor-glow" style={{transform:`translate3d(${cursor.x}px,${cursor.y}px,0)`}} />
      <Topbar onSettings={() => setSettingsOpen(true)} />
      <main>
        <section className="hero section" id="home" ref={heroRef}>
          <div className="hero-orb"></div>
          <div className="hero-content">
            <div className="eyebrow"><span className="live-dot"></span>{t.hero.eyebrow}</div>
            <h1>{t.hero.titleA}<br/><em>{t.hero.titleB}</em></h1>
            <p className="hero-copy">{t.hero.body}</p>
            <div className="hero-actions">
              <a className="button primary" href="#work">{t.hero.cta}<ArrowRight size={17}/></a>
              <a className="button ghost" href="#contact">{t.hero.secondary}</a>
            </div>
          </div>
          <div className="hero-note"><span>GNORT / 67</span><span>WEB · APP · TOOL · EXT</span></div>
          <div className="scroll-mark">SCROLL <span></span></div>
        </section>

        <section className="section work-section" id="work">
          <div className="section-head"><div><div className="eyebrow">{t.work.eyebrow}</div><h2>{t.work.title}</h2></div><span className="section-index">01 / 04</span></div>
          <div className="projects">{t.work.items.map((item,i)=><ProjectCard item={item} index={i} key={item.title}/>)}</div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-head"><div className="eyebrow">{t.about.eyebrow}</div><span className="section-index">02 / 04</span></div>
          <div className="about-grid">
            <h2>{t.about.title}</h2>
            <div><p className="large-copy">{t.about.body}</p><div className="chips">{t.about.chips.map(c=><span key={c}>{c}</span>)}</div></div>
          </div>
        </section>

        <section className="section skills-section">
          <div className="section-head"><div className="eyebrow">{t.skills.eyebrow}</div><span className="section-index">03 / 04</span></div>
          <h2>{t.skills.title}</h2>
          <div className="skills-grid">
            {t.skills.groups.map(([name,items],i)=><div className="skill-group" key={name}>
              <div className="skill-icon">{[<Code2/>,<Layers3/>,<Database/>,<Smartphone/>][i]}</div><h3>{name}</h3><p>{items}</p>
            </div>)}
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="contact-panel">
            <div className="eyebrow">{t.contact.eyebrow}</div>
            <h2>{t.contact.title}</h2>
            <p>{t.contact.body}</p>
            <div className="contact-actions">
              <a className="button primary" href={t.contact.githubUrl} target="_blank" rel="noreferrer"><Github size={18}/>{t.contact.github}</a>
              <a className="button ghost" href={t.contact.emailUrl}><Mail size={18}/>{t.contact.email}</a>
            </div>
            <div className="contact-sign">gnort67<span>© 2026</span></div>
          </div>
          <span className="section-index bottom-index">04 / 04</span>
        </section>
      </main>
      <footer>{t.footer}</footer>
      <BottomNav onSettings={() => setSettingsOpen(true)} labels={t.nav}/>
      <SettingsSheet open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
}

export default App;