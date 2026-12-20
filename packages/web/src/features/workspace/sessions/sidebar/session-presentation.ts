import type { Session } from '@puddle/shared';
import { relativeTime } from '../../../history/history-logic';
import type { SessionGroup } from './types';

export function sessionSearchTerms(query: string) {
  return query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
}

export function filterSessionGroups(
  source: SessionGroup[],
  terms: string[],
  renderTitle: (session: Session) => string,
  accountLabel: ReadonlyMap<number, string>,
  isArchived = false,
) {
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
}

export function sessionActivitySections(filteredGroups: SessionGroup[], activityGroups: boolean) {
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
  return { waiting, displayedGroups };
}
