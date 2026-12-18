import {
  Files,
  FolderGit2,
  GitCompareArrows,
  Search,
  SquareDashedMousePointer,
  SquareTerminal,
} from 'lucide-react';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from '../../components/ui/context-menu';
import { Tooltip, TooltipContent, TooltipTrigger } from '../../components/ui/tooltip';
import type { ReactNode } from 'react';
import { Group, Panel, Separator, type Layout } from 'react-resizable-panels';
import type { SidebarMode } from './sidebar/NavigatorSidebar';
import './tool-canvas.css';

const tools = [
  { key: null, name: 'Focus editor', icon: SquareDashedMousePointer },
  { key: 'files', name: 'Files', icon: Files },
  { key: 'search', name: 'Search', icon: Search },
  { key: 'changes', name: 'Changes', icon: GitCompareArrows },
  { key: 'worktrees', name: 'Worktrees', icon: FolderGit2 },
  { key: 'sessions', name: 'Sessions', icon: SquareTerminal },
] as const;

export function ToolCanvas({
  tool,
  below,
  onMove,
  onSelect,
  onResize,
  defaultLayout,
  editor,
  children,
}: {
  tool: SidebarMode | 'sessions' | null;
  below: boolean;
  onMove: () => void;
  onSelect: (tool: SidebarMode | 'sessions' | null) => void;
  defaultLayout?: Layout;
  onResize: (layout: Layout) => void;
  editor: ReactNode;
  children: ReactNode;
}) {
  const selected = tool && tools.find((item) => item.key === tool);
  const moveLabel = below ? 'Move tool beside editor' : 'Move tool below editor';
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
      <section className="canvas-tool workspace-surface" aria-label={selected.name + ' tool'}>
        <div className="canvas-tool-body">{children}</div>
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
    <section
      className="tool-canvas"
      aria-label="Editor canvas"
      data-dock={below ? 'bottom' : 'side'}
    >
      <nav className="canvas-tools" aria-label="Canvas tools">
        {tools.map(({ key, name, icon: Icon }) => (
          <Tooltip key={name}>
            <ContextMenu>
              <ContextMenuTrigger asChild disabled={!key || key !== tool}>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    aria-label={key ? 'Show ' + name.toLowerCase() : name}
                    aria-pressed={key === tool}
                    onClick={() => onSelect(key === tool ? null : key)}
                  >
                    <Icon aria-hidden="true" />
                  </button>
                </TooltipTrigger>
              </ContextMenuTrigger>
              <ContextMenuContent>
                <ContextMenuItem onSelect={onMove}>{moveLabel}</ContextMenuItem>
              </ContextMenuContent>
            </ContextMenu>
            <TooltipContent side="right">{name}</TooltipContent>
          </Tooltip>
        ))}
      </nav>
      <Group
        className="canvas-group"
        orientation={below ? 'vertical' : 'horizontal'}
        defaultLayout={defaultLayout}
        onLayoutChanged={selected ? onResize : undefined}
      >
        {below ? [editorPanel, separator, toolPanel] : [toolPanel, separator, editorPanel]}
      </Group>
    </section>
  );
}
