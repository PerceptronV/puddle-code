import {
  Files,
  FolderGit2,
  GitCompareArrows,
  PanelBottom,
  PanelRight,
  Search,
  SquareDashedMousePointer,
  SquareTerminal,
  X,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { Group, Panel, type Layout } from 'react-resizable-panels';
import { IslandSeparator } from './layout/IslandSeparator';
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
  const selected = tools.find((item) => item.key === tool);
  const moveLabel = below ? 'Move tool beside editor' : 'Move tool below editor';
  return (
    <section
      className="tool-canvas"
      aria-label="Editor canvas"
      data-dock={below ? 'bottom' : 'side'}
    >
      <nav className="canvas-tools" aria-label="Canvas tools">
        <button
          type="button"
          title="Focus editor"
          aria-label="Focus editor"
          aria-pressed={!tool}
          onClick={() => onSelect(null)}
        >
          <SquareDashedMousePointer />
          <span>Focus</span>
        </button>
        {tools.map(({ key, name, icon: Icon }) => (
          <button
            type="button"
            key={key}
            title={name}
            aria-label={'Show ' + name.toLowerCase()}
            aria-pressed={key === tool}
            onClick={() => onSelect(key === tool ? null : key)}
          >
            <Icon />
            <span>{name}</span>
          </button>
        ))}
      </nav>
      <Group
        className="canvas-group"
        orientation={below ? 'vertical' : 'horizontal'}
        defaultLayout={defaultLayout}
        onLayoutChanged={selected ? onResize : undefined}
      >
        <Panel
          id={below ? 'canvas-editor-height' : 'canvas-editor-width'}
          minSize={below ? 160 : 300}
        >
          <div data-sidebar-main className="canvas-source">
            {editor}
          </div>
        </Panel>
        {selected && (
          <>
            <IslandSeparator
              className={below ? 'workspace-divider-horizontal' : 'workspace-divider-vertical'}
            />
            <Panel
              id={below ? 'canvas-tool-height' : 'canvas-tool-width'}
              defaultSize="28%"
              minSize={below ? 140 : 205}
              maxSize="60%"
            >
              <section
                className="canvas-tool workspace-surface island-outline"
                aria-label={selected.name + ' tool'}
              >
                <header className="canvas-tool-heading">
                  <h2>{selected.name}</h2>
                  <button type="button" onClick={onMove} aria-label={moveLabel} title={moveLabel}>
                    {below ? <PanelRight /> : <PanelBottom />}
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelect(null)}
                    aria-label="Hide tool"
                    title="Hide tool"
                  >
                    <X />
                  </button>
                </header>
                <div className="canvas-tool-body">{children}</div>
              </section>
            </Panel>
          </>
        )}
      </Group>
    </section>
  );
}
