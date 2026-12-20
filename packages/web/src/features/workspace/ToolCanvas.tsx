import { Files, FolderGit2, GitCompareArrows, Search, SquareTerminal } from 'lucide-react';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from '../../components/ui/context-menu';
import { ContentMotion } from '../../components/ui/content-motion';
import { Tooltip, TooltipContent, TooltipTrigger } from '../../components/ui/tooltip';
import { SIDEBAR_POSITIONS, type SidebarPosition } from '../../lib/settings/client-settings';
import type { ReactNode } from 'react';
import { Group, Panel, Separator, type Layout } from 'react-resizable-panels';
import type { SidebarMode } from './sidebar/NavigatorSidebar';
import './tool-canvas.css';

const tools = [
  { key: 'files', name: 'Files', icon: Files },
  { key: 'search', name: 'Search', icon: Search },
  { key: 'changes', name: 'Changes', icon: GitCompareArrows },
  { key: 'worktrees', name: 'Worktrees', icon: FolderGit2 },
  { key: 'sessions', name: 'Sessions', icon: SquareTerminal },
] as const;

export function ToolCanvas({
  tool,
  position,
  onMove,
  onSelect,
  onSearchSessions,
  sessionActions,
  onResize,
  defaultLayout,
  editor,
  children,
}: {
  tool: SidebarMode | 'sessions' | null;
  position: SidebarPosition;
  onMove: (position: SidebarPosition) => void;
  onSelect: (tool: SidebarMode | 'sessions' | null) => void;
  onSearchSessions: () => void;
  sessionActions: ReactNode;
  defaultLayout?: Layout;
  onResize: (layout: Layout) => void;
  editor: ReactNode;
  children: ReactNode;
}) {
  const selected = tool && tools.find((item) => item.key === tool);
  const below = position === 'bottom';
  const editorPanel = (
    <Panel
      key="editor"
      id={below ? 'canvas-editor-height' : 'canvas-editor-width'}
      minSize={below ? 160 : 300}
    >
      <div data-sidebar-main className="canvas-source">
        {editor}
      </div>
    </Panel>
  );
  const toolPanel = selected && (
    <Panel
      key="tool"
      id={below ? 'canvas-tool-height' : 'canvas-tool-width'}
      defaultSize="28%"
      minSize={below ? 140 : 205}
      maxSize="60%"
    >
      <section
        className={
          selected.key === 'sessions'
            ? 'canvas-tool canvas-session-islands'
            : 'canvas-tool workspace-surface workspace-panel'
        }
        aria-label={selected.name + ' tool'}
      >
        <ContentMotion className="canvas-tool-body" motionKey={selected.name}>
          {children}
        </ContentMotion>
      </section>
    </Panel>
  );
  const separator = selected && (
    <Separator
      key="separator"
      className={below ? 'workspace-divider-horizontal' : 'workspace-divider-vertical'}
    />
  );
  return (
    <section className="tool-canvas" aria-label="Editor canvas" data-dock={position}>
      <nav className="canvas-tools" aria-label="Canvas tools">
        <div className="canvas-tool-selectors" data-wallpaper-ink="">
          {tools.map(({ key, name, icon: Icon }) => (
            <Tooltip key={name}>
              <ContextMenu>
                <ContextMenuTrigger asChild disabled={key !== tool}>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      aria-label={'Show ' + name.toLowerCase()}
                      aria-pressed={key === tool}
                      onClick={() => onSelect(key === tool ? null : key)}
                    >
                      <Icon aria-hidden="true" />
                    </button>
                  </TooltipTrigger>
                </ContextMenuTrigger>
                <ContextMenuContent>
                  {key === 'sessions' && (
                    <ContextMenuItem onSelect={onSearchSessions}>Search sessions</ContextMenuItem>
                  )}
                  {SIDEBAR_POSITIONS.filter((side) => side !== position).map((side) => (
                    <ContextMenuItem key={side} onSelect={() => onMove(side)}>
                      Move sidebar to {side}
                    </ContextMenuItem>
                  ))}
                </ContextMenuContent>
              </ContextMenu>
              <TooltipContent side={below ? 'top' : position === 'right' ? 'left' : 'right'}>
                {name}
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
        {sessionActions}
      </nav>
      <Group
        className="canvas-group"
        orientation={below ? 'vertical' : 'horizontal'}
        defaultLayout={defaultLayout}
        onLayoutChanged={selected ? onResize : undefined}
      >
        {position === 'left'
          ? [toolPanel, separator, editorPanel]
          : [editorPanel, separator, toolPanel]}
      </Group>
    </section>
  );
}
