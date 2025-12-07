import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';

const Projects = () => {
  return (
    <section className="section">
      <div className="container stack">
        <div className="section-header">
          <p className="eyebrow">Projects</p>
          <h2>Projects</h2>
          <p className="lede">
          A collection of enterprise-focused work showcasing system reliability, workflow-oriented engineering, and solutions built to support real operational needs.          </p>
        </div>
        <div className="grid two">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
