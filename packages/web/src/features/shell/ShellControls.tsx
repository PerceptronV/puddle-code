import { Settings } from 'lucide-react';
import { ControlTray } from '../../components/ui/control-tray';
import { Button } from '../../components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '../../components/ui/tooltip';
import { LayoutsPopover } from '../layouts/LayoutsPopover';
import { ScratchpadPopover } from '../scratchpad/ScratchpadPopover';
import { ProfilePanel } from '../profile/ProfilePanel';
import { cn } from '../../lib/utils';
import { openSettings } from '../../lib/navigation/hash-route';

export function ShellControls({
  home = false,
  draggable = false,
}: {
  home?: boolean;
  draggable?: boolean;
}) {
  return (
    <ControlTray
      label={home ? 'Settings and profile' : 'Workspace controls'}
      className={cn(
        'shell-header-actions h-full justify-self-end rounded-none!',
        // Empty tray space is native title-bar chrome; only the controls
        // (including the profile's inline rename field) opt out of dragging.
        draggable && 'cursor-default [-webkit-app-region:drag]',
        draggable &&
          '[&>button]:[-webkit-app-region:no-drag] [&>.profile-trigger]:[-webkit-app-region:no-drag]',
      )}
    >
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="compact:h-7 compact:w-7"
            onClick={() => openSettings()}
          >
            <Settings />
            <span className="sr-only">Settings</span>
          </Button>
        </TooltipTrigger>
        <TooltipContent>Settings</TooltipContent>
      </Tooltip>
      {/* Layouts, scratchpad and profile all anchor under their triggers —
            top-right, never centre stage (SPEC §11). */}
      <LayoutsPopover showTrigger={!home} />
      <ScratchpadPopover showTrigger={!home} />
      <ProfilePanel />
    </ControlTray>
  );
}
