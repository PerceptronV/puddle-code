import { sessionTabRef } from '@puddle/shared';
import type { Account, Session } from '@puddle/shared';
import { Archive, Bell } from 'lucide-react';
import { useId, useMemo, useState } from 'react';
import { Link } from 'react-router';
import { InlineLabelEdit } from '../../../../components/inline-label-edit';
import { ContentMotion } from '../../../../components/ui/content-motion';
import { HeightHandle, useResizableHeight } from '../../../../components/resizable-height';
import {
  ContextMenu,
  ContextMenuTrigger,
  menuOnDoubleClick,
} from '../../../../components/ui/context-menu';
import {
  appearanceColourClass,
  appearanceColourStyle,
} from '../../../../lib/appearance/appearance-colours';
import { useHotkeyLabel } from '../../../../lib/navigation/hotkeys';
import { usePatchProject } from '../../../../lib/queries/queries';
import { toastError } from '../../../../lib/transport/errors';
import { cn } from '../../../../lib/utils';
import { relativeTime } from '../../../history/history-logic';
import { useSessionTitleRenderer } from '../../../profile/use-session-title';
import { useActiveDragRef } from '../../layout/TilingDnd';
import { encodeTabTransfer, TAB_MIME } from '../../tabs/tab-transfer';
import { moveWithinGroups } from '../session-order';
import { encodeSessionDrag, SESSION_DRAG_MIME, sessionsForDrag } from '../session-selection';
import { SessionHoverList } from '../SessionHoverList';
import { CollapsibleSessions, ProjectSessionsToggle, SessionIslandToggle } from './controls';
import { setCountDragImage, useArchiveDrop } from './drag';
import { PROJECT_MIME, ProjectMenuBody } from './project-controls';
import { SessionRow } from './SessionRow';
import type { ProjectHeaderActions, SessionGroup, SidebarSessionSelection } from './types';
import { beginProjectWindowDrag, canDragProjectWindow } from '../../../windows/drag/project-drag';

/** The session-list body (extracted so the sidebar shell can swap in Scratchpad). */
export function SessionListBody({
  showProjectNames,
  activityGroups,
  attentionExpanded,
  onAttentionExpandedChange,
  collapsedProjects,
  onToggleProject,
  query,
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
  activityGroups: boolean;
  attentionExpanded: boolean;
  onAttentionExpandedChange: (expanded: boolean) => void;
  collapsedProjects: ReadonlySet<string>;
  onToggleProject: (key: string) => void;
  query: string;
  showArchived: boolean;
  onShowArchivedChange: (expanded: boolean) => void;
  groups: SessionGroup[];
  accounts: Account[];
  activeSessionId: string | null;
  onReorder: (ids: string[]) => void;
  onPromote: (id: string) => void;
  archived: Session[];
  onArchived: (id: string) => void;
  onArchiveDrop: (sessions: readonly string[]) => void;
  selection: SidebarSessionSelection;
  projectActions: ProjectHeaderActions;
}) {
  const listId = useId();
  const [dragging, setDragging] = useState<{
    sourceId: string;
    sessionIds: readonly string[];
  } | null>(null);
  const [dragProject, setDragProject] = useState<string | null>(null);
  const [editingName, setEditingName] = useState<string | null>(null);
  // The Archived header doubles as the archive drop target; while a session
  // drags (a row here, or a centre tab chip) it appears even with nothing
  // archived yet, so there is always somewhere to drop.
  const archiveDrop = useArchiveDrop('list', onArchiveDrop);
  const activeDragRef = useActiveDragRef();
  const sessionDragActive =
    dragging !== null || (activeDragRef !== null && activeDragRef.type !== 'editor');
  const patchProject = usePatchProject();
  const paletteKey = useHotkeyLabel('palette.toggle');
  const accountLabel = new Map(accounts.map((a) => [a.id, a.label]));
  const renderTitle = useSessionTitleRenderer();
  const terms = query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
  const filterGroups = (source: SessionGroup[], isArchived = false) => {
    if (terms.length === 0) return source;
    return source
      .map((group) => ({
        ...group,
        sessions: group.sessions.filter((session) => {
          const details = [
            group.name,
            renderTitle(session),
            session.branch,
            session.kind === 'agent' ? (session.agent_type ?? 'agent') : session.kind,
            isArchived
              ? session.last_activity_at === null
                ? ''
                : relativeTime(session.last_activity_at, undefined, { alwaysRelative: true })
              : session.account_id === null
                ? ''
                : accountLabel.get(session.account_id),
          ]
            .join(' ')
            .toLocaleLowerCase();
          return terms.every((term) => details.includes(term));
        }),
      }))
      .filter((group) => group.sessions.length > 0);
  };
  const filteredGroups = filterGroups(groups);
  const waiting = activityGroups
    ? filteredGroups.flatMap(({ sessions }) =>
        sessions.filter(({ status }) => status === 'waiting_input'),
      )
    : [];
  const displayedGroups = activityGroups
    ? filteredGroups.map((group) => ({
        ...group,
        sessions: group.sessions.filter(({ status }) => status !== 'waiting_input'),
      }))
    : filteredGroups;
  const liveCollapsed = (id: string) => showProjectNames && collapsedProjects.has(id);
  const archiveCollapsed = (id: string) =>
    showProjectNames && id !== '' && collapsedProjects.has(`archived-${id}`);
  const visibleSessions = [
    ...(attentionExpanded ? waiting : []),
    ...displayedGroups.flatMap(({ projectId, sessions }) =>
      liveCollapsed(projectId) ? [] : sessions,
    ),
  ];
  const visibleIds = visibleSessions.map(({ id }) => id);
  const selectedIds = visibleIds.filter((id) => selection.ids.has(id));
  // The open archived pane's height, dragged by the border above its header.
  const { height: archivedHeight, handle } = useResizableHeight('sessions-archived', 200, {
    sized: 'below',
    min: 96,
  });
  // Archived sessions grouped like the live ones (SPEC §12), in the same project
  // order — a flat list of every project's archives was unreadable once more
  // than one project had any. A session whose project has no group (an archived
  // project) still lists, under no header, rather than disappearing.
  const archivedGroups = useMemo<SessionGroup[]>(() => {
    const placed = new Set<string>();
    const byProject = groups.map((g) => {
      const rows = archived.filter((s) => s.project_id === g.projectId);
      for (const s of rows) placed.add(s.id);
      return { ...g, sessions: rows };
    });
    const orphans = archived.filter((s) => !placed.has(s.id));
    return [
      ...byProject.filter((g) => g.sessions.length > 0),
      ...(orphans.length > 0
        ? [{ projectId: '', name: '', abbrev: '', colour: null, repoId: -1, sessions: orphans }]
        : []),
    ];
  }, [groups, archived]);

  const displayedArchivedGroups = filterGroups(archivedGroups, true);
  const noMatches =
    terms.length > 0 &&
    filteredGroups.length === 0 &&
    (!showArchived || displayedArchivedGroups.length === 0);

  const move = (id: string, before: string) => {
    const next = moveWithinGroups(groups, id, before);
    if (next) onReorder(next);
  };
  const commitName = (group: SessionGroup, value: string) => {
    setEditingName(null);
    const next = value.trim();
    if (!next || next === group.name) return;
    patchProject.mutate({ id: group.projectId, name: next }, { onError: (e) => toastError(e) });
  };

  const renderRows = (rows: Session[]) => (
    <>
      {rows.map((session) => (
        <li
          key={session.id}
          draggable
          onDragStart={(e) => {
            const sessionIds = sessionsForDrag(visibleIds, selection.ids, session.id);
            // Reorders within the list AND, dropped on a tiling pane,
            // opens the grabbed session there as a permanent tab. A
            // selected batch travels beside that single-tab payload
            // for the archive target.
            e.dataTransfer.setData(
              TAB_MIME,
              encodeTabTransfer(sessionTabRef(session), {
                projectId: session.project_id,
              }),
            );
            e.dataTransfer.setData(SESSION_DRAG_MIME, encodeSessionDrag(sessionIds));
            e.dataTransfer.effectAllowed = 'copyMove';
            if (sessionIds.length > 1) setCountDragImage(e, sessionIds.length);
            if (!selection.ids.has(session.id)) selection.onSelectOnly(session.id);
            setDragging({ sourceId: session.id, sessionIds });
          }}
          onDragEnd={() => setDragging(null)}
          onDragOver={(e) => {
            e.preventDefault();
            if (dragging?.sessionIds.length === 1 && dragging.sourceId !== session.id)
              move(dragging.sourceId, session.id);
          }}
          className={cn(
            'transition-opacity',
            dragging?.sessionIds.includes(session.id) && 'opacity-50',
          )}
        >
          <SessionRow
            session={session}
            activeSessionId={activeSessionId}
            accountLabel={accountLabel}
            onPromote={onPromote}
            onArchived={onArchived}
            selectedIds={selectedIds}
            visibleSessions={visibleSessions}
            selection={selection}
            ellipsis
          />
        </li>
      ))}
    </>
  );

  return (
    <>
      {waiting.length > 0 && (
        <>
          <section
            aria-label="Attention"
            className="workspace-surface workspace-panel flex max-h-[40%] shrink-0 flex-col"
          >
            <SessionIslandToggle
              icon={Bell}
              label="Attention"
              count={waiting.length}
              expanded={attentionExpanded}
              aria-controls={`${listId}-attention`}
              onClick={() => onAttentionExpandedChange(!attentionExpanded)}
            />
            <ContentMotion
              motionKey={String(attentionExpanded)}
              className="min-h-0 overflow-hidden"
            >
              <div
                id={`${listId}-attention`}
                hidden={!attentionExpanded}
                className="h-full min-h-0"
              >
                {attentionExpanded && (
                  <SessionHoverList className="no-scrollbar h-full overflow-y-auto overscroll-contain pb-1.5">
                    <ul className="mx-2 flex flex-col gap-0.5 compact:gap-0">
                      {renderRows(waiting)}
                    </ul>
                  </SessionHoverList>
                )}
              </div>
            </ContentMotion>
          </section>
          <div className="h-[var(--ui-surface-gap)] shrink-0" />
        </>
      )}
      <div className="workspace-surface workspace-panel flex min-h-0 flex-1 flex-col">
        {/* body */}
        {/* No horizontal padding: the active/hover fill-shift bleeds to both
          sidebar edges (each row carries its own px-3). Scrolls without a
          visible scrollbar so a long cross-project list still works. */}
        <SessionHoverList className="no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain pb-1.5">
          {terms.length === 0 &&
            groups.every(({ sessions }) => sessions.length === 0) &&
            archived.length === 0 && (
              <p className="px-3 py-3 text-xs text-fg-muted">
                No sessions yet — press {paletteKey} to start one.
              </p>
            )}
          {noMatches && (
            <p role="status" className="px-3 py-3 text-xs text-fg-muted">
              No matching sessions.
            </p>
          )}
          {displayedGroups.map((group) => (
            <div
              key={group.projectId}
              data-session-project={group.projectId}
              className="mx-2 py-1 [&+[data-session-project]]:border-t [&+[data-session-project]]:border-border"
              onDragOver={(e) => {
                if (!dragProject) return;
                e.preventDefault();
                if (dragProject !== group.projectId)
                  projectActions.onMoveProject(dragProject, group.projectId);
              }}
            >
              {/* The header right-clicks into the new-agent/terminal menu and
                drags to reorder projects (the same projectOrder the homescreen
                cards persist); while any header drags, the session lists
                collapse so only the names reposition. A single click navigates
                (any project); a DOUBLE-click opens the same menu, where Change
                project name sits among the other actions (decision
                2026-08-05 — see the collapsed rail's abbreviation). */}
              {showProjectNames && (
                <div className="flex min-w-0 items-center gap-0.5 px-1.5 pb-1 pt-1.5">
                  <ProjectSessionsToggle
                    name={`${group.name} sessions`}
                    collapsed={liveCollapsed(group.projectId)}
                    controls={`${listId}-${group.projectId}`}
                    onClick={() => onToggleProject(group.projectId)}
                  />
                  {editingName === group.projectId ? (
                    <InlineLabelEdit
                      initial={group.name}
                      maxLength={100}
                      className="block min-w-0 flex-1 text-2xs font-medium tracking-wide text-fg"
                      onCommit={(v) => commitName(group, v)}
                      onCancel={() => setEditingName(null)}
                    />
                  ) : (
                    <ContextMenu>
                      <ContextMenuTrigger asChild>
                        <Link
                          to={`/project/${group.projectId}`}
                          data-sidebar-motion={`sessions-project-${group.projectId}`}
                          style={appearanceColourStyle(group.colour)}
                          {...menuOnDoubleClick()}
                          draggable
                          title={
                            canDragProjectWindow(group.projectId)
                              ? 'Drag project back to its host window'
                              : undefined
                          }
                          onDragStart={(e) => {
                            if (beginProjectWindowDrag(e.dataTransfer, group.projectId)) return;
                            e.dataTransfer.setData(PROJECT_MIME, group.projectId);
                            setDragProject(group.projectId);
                          }}
                          onDragEnd={() => setDragProject(null)}
                          className={cn(
                            'min-w-0 flex-1 truncate text-2xs font-medium uppercase tracking-wide transition-colors',
                            canDragProjectWindow(group.projectId) &&
                              'cursor-grab active:cursor-grabbing',
                            group.colour
                              ? cn(appearanceColourClass(group.colour), 'hover:opacity-75')
                              : 'text-fg-gold hover:text-fg',
                            dragProject === group.projectId && 'opacity-50',
                          )}
                        >
                          {group.name}
                        </Link>
                      </ContextMenuTrigger>
                      <ProjectMenuBody
                        projectId={group.projectId}
                        name={group.name}
                        colour={group.colour}
                        actions={projectActions}
                        editLabel={{
                          label: 'Change project name',
                          onSelect: () => setEditingName(group.projectId),
                        }}
                      />
                    </ContextMenu>
                  )}
                </div>
              )}
              <CollapsibleSessions
                id={`${listId}-${group.projectId}`}
                collapsed={dragProject !== null || liveCollapsed(group.projectId)}
              >
                <ul className="flex flex-col gap-0.5 overflow-hidden compact:gap-0">
                  {renderRows(group.sessions)}
                </ul>
              </CollapsibleSessions>
            </div>
          ))}
        </SessionHoverList>
        {/* Archived sessions: hidden by default under a collapsible header at the
          bottom, never deleted — click one to reopen it and read its history
          (SPEC §4). Open, the pane is GROUPED BY PROJECT exactly as the live
          list is, each row saying when it was last active, and its top border
          drags to give the pane more (or less) of the sidebar. */}
        {(archived.length > 0 || sessionDragActive || showArchived) && (
          <>
            {showArchived && <HeightHandle handle={handle} label="Resize the archived sessions" />}
            <div
              data-session-archive-island
              className={cn(
                'flex shrink-0 flex-col overflow-hidden transition-[height] duration-200 ease-out',
                handle.dragging && 'transition-none',
              )}
              // A concrete header height lets CSS reverse interrupted transitions.
              // Keep the same cap in both states so a tall saved size cannot jump
              // past the current sidebar's bounds when it starts closing.
              style={{
                height: showArchived
                  ? archivedHeight
                  : 'calc(var(--text-2xs--line-height) + 0.75rem)',
                maxHeight: '70%',
              }}
            >
              <SessionIslandToggle
                data-sidebar-motion="sessions-archive"
                ref={archiveDrop.setNodeRef}
                icon={Archive}
                label="Archived"
                count={archived.length}
                expanded={showArchived}
                onClick={() => onShowArchivedChange(!showArchived)}
                {...archiveDrop.props}
                className={archiveDrop.armed ? 'bg-selection text-fg' : undefined}
              />
              <ContentMotion
                motionKey={String(showArchived)}
                className="min-h-0 flex-1 overflow-hidden"
              >
                {showArchived && (
                  <SessionHoverList className="no-scrollbar h-full min-h-0 overflow-y-auto overscroll-contain pb-1.5">
                    {archived.length === 0 && (
                      <p className="px-3 py-3 text-xs text-fg-muted">No archived sessions.</p>
                    )}
                    {displayedArchivedGroups.map((group) => (
                      <div
                        key={group.projectId}
                        data-session-project={group.projectId}
                        className="mx-2 py-1"
                      >
                        {/* Dimmer than a live group's header and inert: archived rows
                        are for finding one session again, not for navigating
                        projects (that is the live list's header, right above). */}
                        {showProjectNames && group.name !== '' && (
                          <div className="flex min-w-0 items-center gap-0.5 px-1.5 pb-1">
                            <ProjectSessionsToggle
                              name={`archived ${group.name} sessions`}
                              collapsed={archiveCollapsed(group.projectId)}
                              controls={`${listId}-archived-${group.projectId}`}
                              onClick={() => onToggleProject(`archived-${group.projectId}`)}
                            />
                            <div
                              style={appearanceColourStyle(group.colour)}
                              className={cn(
                                'truncate text-2xs font-medium uppercase tracking-wide',
                                group.colour
                                  ? cn(appearanceColourClass(group.colour), 'opacity-70')
                                  : 'text-fg-muted',
                              )}
                            >
                              {group.name}
                            </div>
                          </div>
                        )}
                        <CollapsibleSessions
                          id={`${listId}-archived-${group.projectId}`}
                          collapsed={archiveCollapsed(group.projectId)}
                        >
                          <ul className="flex flex-col gap-0.5 compact:gap-0">
                            {group.sessions.map((session) => (
                              <li key={session.id}>
                                <SessionRow
                                  session={session}
                                  activeSessionId={activeSessionId}
                                  accountLabel={accountLabel}
                                  onArchived={onArchived}
                                  ellipsis
                                  lastActive
                                />
                              </li>
                            ))}
                          </ul>
                        </CollapsibleSessions>
                      </div>
                    ))}
                  </SessionHoverList>
                )}
              </ContentMotion>
            </div>
          </>
        )}
      </div>
    </>
  );
}
