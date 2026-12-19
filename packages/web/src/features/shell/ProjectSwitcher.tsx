import { Check, ChevronDown, FolderClosed } from 'lucide-react';
import { useNavigate, useParams } from 'react-router';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../../components/ui/dropdown-menu';
import {
  appearanceColourClass,
  appearanceColourStyle,
} from '../../lib/appearance/appearance-colours';
import { useProfileSettings, useProjectDetail, useProjects } from '../../lib/queries/queries';
import { cn } from '../../lib/utils';
import { useCurrentProfileId } from '../profile/profile-store';
import { orderByDrag } from '../workspace/sessions/session-order';

export function ProjectSwitcher() {
  const { id } = useParams();
  const navigate = useNavigate();
  const profile = useCurrentProfileId() ?? undefined;
  const { data } = useProjectDetail(id);
  const projects = useProjects(profile);
  const settings = useProfileSettings(profile);
  const current = data?.project;
  // Project detail queries retain previous data during navigation.
  if (!current || current.id !== id) return null;
  const choices = orderByDrag(
    (projects.data ?? [current]).filter((project) => !project.archived || project.id === id),
    settings.data?.projectOrder ?? [],
  );
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="shell-project [-webkit-app-region:no-drag]"
          aria-label={`Switch project, current project ${current.name}`}
        >
          <span
            className={cn('shell-project-mark', appearanceColourClass(current.colour))}
            style={appearanceColourStyle(current.colour)}
          >
            <FolderClosed aria-hidden="true" />
          </span>
          <span className="truncate">{current.name}</span>
          <ChevronDown className="size-3 shrink-0 text-fg-muted" aria-hidden="true" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        aria-label="Switch project"
        className="max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-48 max-w-[min(24rem,90vw)] overflow-y-auto"
      >
        {choices.map((project) => (
          <DropdownMenuItem
            key={project.id}
            textValue={project.name}
            aria-current={project.id === id ? 'page' : undefined}
            onSelect={() => {
              if (project.id !== id) void navigate(`/project/${project.id}`);
            }}
          >
            <FolderClosed
              className={cn('shrink-0', appearanceColourClass(project.colour))}
              style={appearanceColourStyle(project.colour)}
              aria-hidden="true"
            />
            <span className="truncate">{project.name}</span>
            {project.id === id && <Check className="ml-auto shrink-0" aria-hidden="true" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
