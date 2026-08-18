import { Github, Settings2, Globe2 } from "./Icons";
import { useApp } from "../context/AppContext";

export default function Topbar({ onSettings }) {
  const { settings, update, t } = useApp();
  return (
    <header className="topbar">
      <a className="brand" href="#home" aria-label="Gnort home">
        <span className="brand-mark">G</span><span>gnort</span>
      </a>
      <nav className="desktop-nav">
        <a href="#work">{t.nav.work}</a><a href="#about">{t.nav.about}</a><a href="#contact">{t.nav.contact}</a>
      </nav>
      <div className="top-actions">
        <button className="icon-btn" onClick={() => update("lang", settings.lang === "en" ? "vi" : "en")} aria-label="Change language"><Globe2 size={17}/><span>{settings.lang.toUpperCase()}</span></button>
        <a className="icon-btn github-btn" href="https://github.com/gnort67" target="_blank" rel="noreferrer"><Github size={18}/></a>
        <button className="icon-btn" onClick={onSettings} aria-label={t.nav.settings}><Settings2 size={18}/></button>
      </div>
    </header>
  );
}