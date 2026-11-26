import { ArrowUpRight } from "lucide-react";
import type { Project } from "../lib/site-content";
import { JellyPanel } from "./JellyPanel";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <JellyPanel className={`project-panel ${project.highlight ? "project-panel--featured" : ""}`}>
      <article className="project-card">
        <div className="project-number" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </div>

        <div className="project-main">
          <div className="project-meta">
            <span>{project.highlight ? "精选项目" : "项目记录"}</span>
            <span>{project.year}</span>
          </div>

          <h3>{project.title}</h3>
          <p className="project-summary">{project.summary}</p>

          <div className="project-challenge">
            <span>核心问题</span>
            <p>{project.challenge}</p>
          </div>

          <div className="project-footer">
            <ul className="tech-list" aria-label={`${project.title} 技术栈`}>
              {project.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>

            {project.repo ? (
              <a className="project-link" href={project.repo} target="_blank" rel="noreferrer">
                查看源码
                <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.5} />
              </a>
            ) : null}
          </div>
        </div>
      </article>
    </JellyPanel>
  );
}
