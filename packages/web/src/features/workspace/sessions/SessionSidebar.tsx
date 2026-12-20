import type { Account, Session } from '@puddle/shared';
import { Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ControlTray } from '../../../components/ui/control-tray';
import './session-sidebar.css';
import { SessionListBody } from './sidebar/SessionList';
import { IconButton } from './sidebar/controls';
import type { ProjectHeaderActions, SessionGroup, SidebarSessionSelection } from './sidebar/types';

/**
 * Session list: a display-font title over the mono branch (git-branch icon) and
 * account (agent-brand icon) lines, live status glyphs, badges, lifecycle menu.
 * Sessions are grouped by project (a header per project in the cross-project
 * view); the list scrolls with no visible scrollbar while the controls stay
 * fixed. Archived sessions are not deleted — they collapse into a disclosure at
 * the bottom so they stay reachable (SPEC §4, §12).
 */
export function SessionSidebar({
  showProjectNames,
  searching,
  setSearching,
  showArchived,
  onShowArchivedChange,
  groups,
  accounts,
  activeSessionId,
  onReorder,
  onPromote,
  archived,
  onArchived,
  onArchiveDrop,
  selection,
  projectActions,
}: {
  showProjectNames: boolean;
  searching: boolean;
  setSearching: (value: boolean) => void;
  showArchived: boolean;
  onShowArchivedChange: (expanded: boolean) => void;
  groups: SessionGroup[];
  accounts: Account[];
  activeSessionId: string | null;
  /** Rows drag-reorder within their project group; `ids` is the full visible order. */
  onReorder: (ids: string[]) => void;
  /** Double-click: pin the session's (preview) terminal tab. */
  onPromote: (id: string) => void;
  /** Current project's archived sessions. */
  archived: Session[];
  onArchived: (id: string) => void;
  /** A session dropped on the Archived header: archive it (SPEC §12). */
  onArchiveDrop: (sessions: readonly string[]) => void;
  selection: SidebarSessionSelection;
  projectActions: ProjectHeaderActions;
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (searching) inputRef.current?.focus();
  }, [searching]);
  const closeSearch = () => {
    setSearching(false);
    setQuery('');
    document
      .querySelector<HTMLButtonElement>(
        '[aria-label="Show sessions"], [aria-label="Hide sessions"]',
      )
      ?.focus();
  };
  return (
    <div className="flex h-full min-h-0 flex-col">
      {searching && (
        <ControlTray label="Search sessions" className="m-1.5 flex shrink-0">
          <Search className="ml-1 size-4 shrink-0 text-fg-muted" />
          <input
            ref={inputRef}
            type="search"
            aria-label="Search displayed sessions"
            placeholder="Search sessions…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                event.preventDefault();
                event.stopPropagation();
                closeSearch();
              }
            }}
            className="h-[var(--ui-control-height)] min-w-0 flex-1 bg-transparent text-xs text-fg outline-none"
          />
          <IconButton icon={X} label="Close session search" onClick={closeSearch} />
        </ControlTray>
      )}
      <SessionListBody
        showProjectNames={showProjectNames}
        query={query}
        showArchived={showArchived}
        onShowArchivedChange={onShowArchivedChange}
        groups={groups}
        accounts={accounts}
        activeSessionId={activeSessionId}
        onReorder={onReorder}
        onPromote={onPromote}
        archived={archived}
        onArchived={onArchived}
        onArchiveDrop={onArchiveDrop}
        selection={selection}
        projectActions={projectActions}
      />
    </div>
  );
}
