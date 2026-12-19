import { useEffect } from 'react';

type TitleScope = 'shell' | 'workspace';
const titles = new Map<TitleScope, { name: string }>();

export function editorDocumentTitle(name = globalThis.location?.hostname || 'localhost'): string {
  return name + ' - Puddle Editor';
}

/** A workspace owns its title until it unmounts; the host title stays a fallback. */
export function registerDocumentTitle(scope: TitleScope, name: string): () => void {
  const owner = { name };
  const publish = () => {
    document.title = editorDocumentTitle(
      titles.get('workspace')?.name ?? titles.get('shell')?.name,
    );
  };
  titles.set(scope, owner);
  publish();
  return () => {
    if (titles.get(scope) !== owner) return;
    titles.delete(scope);
    publish();
  };
}

export function useDocumentTitle(scope: TitleScope, name: string | undefined): void {
  useEffect(() => (name ? registerDocumentTitle(scope, name) : undefined), [scope, name]);
}
