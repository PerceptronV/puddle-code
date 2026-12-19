import { afterEach, expect, it, vi } from 'vitest';
import { registerDocumentTitle } from '../../../src/features/shell/title/document-title';

const releases: (() => void)[] = [];
function title(scope: 'shell' | 'workspace', value: string) {
  const release = registerDocumentTitle(scope, value);
  releases.push(release);
  return release;
}
afterEach(() => {
  releases.reverse().forEach((release) => release());
  releases.length = 0;
  vi.unstubAllGlobals();
});

it('keeps project identity through host title changes and restores the latest host title on exit', () => {
  vi.stubGlobal('document', { title: 'localhost - Puddle Editor' });
  title('shell', 'Laptop');
  const leaveProject = title('workspace', 'Project');
  expect(document.title).toBe('Project - Puddle Editor');
  title('shell', 'Other host');
  expect(document.title).toBe('Project - Puddle Editor');
  leaveProject();
  expect(document.title).toBe('Other host - Puddle Editor');
});

it('does not let an old workspace cleanup erase its replacement', () => {
  vi.stubGlobal('document', { title: 'localhost - Puddle Editor' });
  title('shell', 'Laptop');
  const leaveOld = title('workspace', 'Old project');
  const leaveNew = title('workspace', 'New project');
  leaveOld();
  expect(document.title).toBe('New project - Puddle Editor');
  leaveNew();
  expect(document.title).toBe('Laptop - Puddle Editor');
});
