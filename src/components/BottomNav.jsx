import { Home, BriefcaseBusiness, UserRound, Mail, Settings2 } from "lucide-react";
export default function BottomNav({ onSettings, labels }) {
  return <nav className="bottom-nav">
    <a href="#home"><Home size={19}/><span>{labels.home}</span></a>
    <a href="#work"><BriefcaseBusiness size={19}/><span>{labels.work}</span></a>
    <a href="#about"><UserRound size={19}/><span>{labels.about}</span></a>
    <a href="#contact"><Mail size={19}/><span>{labels.contact}</span></a>
    <button onClick={onSettings}><Settings2 size={19}/><span>{labels.settings}</span></button>
  </nav>
}