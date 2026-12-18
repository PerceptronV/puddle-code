import type { Project } from '@puddle/shared';
import { PanelsTopLeft } from 'lucide-react';
import { Link } from 'react-router';
import { projectAbbrev } from '../../lib/project-abbrev';
import {
  appearanceColourClass,
  appearanceColourStyle,
} from '../../lib/appearance/appearance-colours';
import { cn } from '../../lib/utils';
import './project-dock.css';

export function ProjectFolder({ project }: { project: Project }) {
  return (
    <span
      aria-hidden
      className={cn('desk-folder', appearanceColourClass(project.colour) || 'text-accent')}
      style={appearanceColourStyle(project.colour)}
    >
      <span>{projectAbbrev(project)}</span>
    </span>
  );
}

export function ProjectDock({ projects }: { projects: Project[] }) {
  return (
    <nav className="desk-dock" aria-label="Project dock">
      <Link
        className="desk-dock-item"
        to="/"
        title="All projects"
        aria-label="All projects"
        aria-current="page"
      >
        <PanelsTopLeft aria-hidden className="desk-home-mark" />
      </Link>
      {projects.map((project) => (
        <Link
          key={project.id}
          className="desk-dock-item"
          aria-label={project.name}
          title={project.name}
          to={`/project/${project.id}`}
        >
          <ProjectFolder project={project} />
        </Link>
      ))}
    </nav>
  );
}
