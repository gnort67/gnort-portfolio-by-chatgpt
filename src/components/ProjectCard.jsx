import { ArrowUpRight } from "./Icons";

export default function ProjectCard({ item, index }) {
  return (
    <article className={`project-card project-${index}`}>
      <div className="project-visual">
        <span className="project-number">0{index + 1}</span>
        <div className="visual-grid"></div>
        <div className="visual-window">
          <div className="window-bar"><i></i><i></i><i></i></div>
          <div className="window-content"><span></span><span></span><span></span></div>
        </div>
        <ArrowUpRight className="visual-arrow" size={24}/>
      </div>
      <div className="project-meta">
        <div><small>{item.type}</small><h3>{item.title}</h3></div>
        <ArrowUpRight size={20}/>
      </div>
      <p>{item.desc}</p>
      <div className="stack">{item.stack}</div>
    </article>
  );
}