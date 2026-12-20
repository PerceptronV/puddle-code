import type { Session } from '@puddle/shared';
import { FolderX, MessageCircleX, ShieldOff, TriangleAlert } from 'lucide-react';

export function sessionAlerts(session: Session) {
  return [
    {
      shown: session.skip_permissions,
      icon: ShieldOff,
      label: 'Running with permission prompts skipped',
      tone: 'text-warning',
    },
    {
      shown: session.worktree_missing,
      icon: FolderX,
      label: 'Worktree directory is gone — archive only',
      tone: 'text-interrupted',
    },
    {
      shown: session.conversation_missing,
      icon: MessageCircleX,
      label: 'Native conversation is missing — resume unavailable',
      tone: 'text-interrupted',
    },
    {
      shown: session.native_sync === 'fallback' && session.status !== 'archived',
      icon: TriangleAlert,
      label: 'In-agent conversation switches are not synchronised',
      tone: 'text-fg-muted',
    },
  ].filter(({ shown }) => shown);
}
