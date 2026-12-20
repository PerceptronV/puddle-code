import type { Session } from '@puddle/shared';
import { Button } from '../../../../components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '../../../../components/ui/popover';
import { Tooltip, TooltipContent, TooltipTrigger } from '../../../../components/ui/tooltip';
import { SessionLabel } from './SessionLabel';
import { cn } from '../../../../lib/utils';
import { useSessionTitleRenderer } from '../../../profile/use-session-title';
import { SessionGlyph } from '../../../status/SessionGlyph';
import type { SidebarSessionSelection } from './types';

export function SessionSelectionMenu({
  session,
  accountLabel,
  sessions,
  selection,
}: {
  session: Session;
  accountLabel?: string;
  sessions: readonly Session[];
  selection: SidebarSessionSelection;
}) {
  const title = useSessionTitleRenderer();
  return (
    <Popover
      onOpenChange={(open) => {
        if (open && !selection.ids.has(session.id)) selection.onSelectOnly(session.id);
      }}
    >
      <Tooltip>
        <TooltipTrigger asChild>
          <PopoverTrigger asChild>
            <button
              type="button"
              aria-label={`Select sessions starting with ${title(session)}`}
              className={cn(
                'session-selection-trigger absolute z-10 grid size-6 cursor-pointer place-items-center rounded-md hover:bg-explorer-hover',
                selection.ids.has(session.id) && 'bg-explorer-selection',
              )}
            >
              <SessionGlyph
                status={session.status}
                kind={session.kind}
                agentType={session.agent_type}
                detectedAgentType={session.detected_agent_type}
                stale={session.stale_running}
              />
            </button>
          </PopoverTrigger>
        </TooltipTrigger>
        <TooltipContent side="bottom">
          <SessionLabel session={session} accountLabel={accountLabel} />
        </TooltipContent>
      </Tooltip>
      <PopoverContent side="right" align="start" aria-label="Select sessions" className="w-64 p-2">
        <div className="flex items-center justify-between gap-2 px-1 text-2xs text-fg-muted">
          <span>{sessions.filter(({ id }) => selection.ids.has(id)).length} selected</span>
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => selection.onSetSelection(sessions.map(({ id }) => id))}
            >
              Select all
            </Button>
            <Button variant="ghost" size="sm" onClick={() => selection.onSetSelection([])}>
              Select none
            </Button>
          </div>
        </div>
        <ul className="max-h-60 overflow-auto">
          {sessions.map((item) => (
            <li key={item.id}>
              <label className="flex cursor-pointer items-center gap-2 rounded-md p-1.5 text-xs hover:bg-explorer-hover">
                <input
                  type="checkbox"
                  className="accent-[var(--accent)]"
                  checked={selection.ids.has(item.id)}
                  onChange={() => selection.onSelect(item.id, { shift: false, toggle: true })}
                />
                <span className="truncate" title={title(item)}>
                  {title(item)}
                </span>
              </label>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
}
