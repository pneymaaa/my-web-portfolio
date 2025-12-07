import { ExternalLink, GitHub, Tag } from '../icons';
import type { Project } from '../types';

type ProjectCardProps = {
  project: Project;
};

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <article className="project-card">
      <div className="project-header">
        <div className="project-name">{project.title}</div>
        <div className="project-links">
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noreferrer" aria-label="Repository">
              <GitHub />
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" aria-label="Live demo">
              <ExternalLink />
            </a>
          )}
        </div>
      </div>
      <p className="project-description">{project.description}</p>
      <div className="project-meta">
        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">
              <Tag /> {tag}
            </span>
          ))}
        </div>
        <span className="project-year">{project.year}</span>
      </div>
    </article>
  );
};

export default ProjectCard;
