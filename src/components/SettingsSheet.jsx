import { X, Moon, Sun, Monitor, Palette, Type, Sparkles, Check } from "./Icons";
import { useApp } from "../context/AppContext";

export default function SettingsSheet({ open, onClose }) {
  const { settings, update, daily, themes, fonts } = useApp();
  if (!open) return null;
  return (
    <div className="sheet-backdrop" onMouseDown={onClose}>
      <aside className="settings-sheet" onMouseDown={e => e.stopPropagation()}>
        <div className="sheet-head"><div><small>PERSONALIZE</small><h2>Settings</h2></div><button className="icon-btn" onClick={onClose}><X size={20}/></button></div>
        <div className="settings-grid">
          <section className="setting-section">
            <div className="setting-label"><Moon size={17}/><span>Appearance</span></div>
            <div className="segmented">
              {[["light",<Sun size={16}/>,"Light"],["dark",<Moon size={16}/>,"Dark"],["system",<Monitor size={16}/>,"System"]].map(([id,icon,label]) =>
                <button className={settings.mode===id?"active":""} key={id} onClick={()=>update("mode",id)}>{icon}{label}</button>
              )}
            </div>
          </section>
          <section className="setting-section">
            <div className="setting-label"><Palette size={17}/><span>Accent</span></div>
            <div className="color-grid">{themes.map(x=><button key={x} className={`color-dot ${x} ${settings.theme===x?"selected":""}`} onClick={()=>update("theme",x)} aria-label={x}>{settings.theme===x&&<Check size={15}/>}</button>)}</div>
            <button className="subtle-btn" onClick={daily}><Sparkles size={16}/> Randomize today's color</button>
          </section>
          <section className="setting-section">
            <div className="setting-label"><Type size={17}/><span>Font</span></div>
            <div className="font-list">{fonts.map(f=><button key={f.id} className={settings.font===f.id?"active":""} onClick={()=>update("font",f.id)} style={{fontFamily:f.value}}>{f.label}{settings.font===f.id&&<Check size={15}/>}</button>)}</div>
          </section>
          <section className="setting-section">
            <div className="setting-label"><Type size={17}/><span>Text size</span><strong>{Math.round(settings.scale*100)}%</strong></div>
            <input className="range" type="range" min="0.9" max="1.15" step="0.05" value={settings.scale} onChange={e=>update("scale",Number(e.target.value))}/>
          </section>
        </div>
      </aside>
    </div>
  );
}