/* global document, getComputedStyle -- evaluated in the isolated browser */
// Run with the daemon-free preview server already listening on localhost:5174.
import assert from 'node:assert/strict';
import { chromium } from '@playwright/test';
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('pageerror', (e) => {
    errors.push(e.message);
    console.log('BROWSER ERROR', e.message);
  });

  await page.goto(process.env.PREVIEW_URL ?? 'http://localhost:5174/');
  await page.getByRole('button', { name: 'Close', exact: true }).click();
  await page.getByRole('group', { name: 'Workspace controls' }).waitFor();
  await page.waitForFunction(() => document.title === 'puddle — UI preview · sample data');
  const actionTray = page.getByRole('group', { name: 'Workspace controls' });
  assert.equal(
    await actionTray.evaluate((el) => getComputedStyle(el).backgroundColor),
    'rgba(0, 0, 0, 0)',
  );
  assert.equal(
    await actionTray
      .locator('button')
      .nth(1)
      .evaluate((el) => getComputedStyle(el, '::before').content),
    'none',
  );
  const tools = page.getByRole('navigation', { name: 'Canvas tools' });
  assert.equal((await tools.innerText()).trim(), '');
  const focusTool = tools.getByRole('button', { name: 'Focus editor' });
  await focusTool.hover();
  await page.getByRole('tooltip', { name: 'Focus editor' }).waitFor();
  const sessions = page.getByRole('region', { name: 'Sessions tool' });
  if (!(await sessions.isVisible()))
    await tools.getByRole('button', { name: 'Show sessions' }).click();
  await page.waitForFunction(
    () => !document.documentElement.classList.contains('sidebar-transition'),
  );
  const editor = page.locator('[data-sidebar-main]');
  const [railBounds, editorBounds, toolBounds] = await Promise.all(
    [tools, editor, sessions].map((part) => part.boundingBox()),
  );
  assert.ok(railBounds.x + railBounds.width <= toolBounds.x + 1);
  assert.ok(toolBounds.x + toolBounds.width <= editorBounds.x + 1);
  assert.equal(
    await tools.evaluate((el) => getComputedStyle(el).backgroundColor),
    'rgba(0, 0, 0, 0)',
  );
  for (const colorScheme of ['dark', 'light']) {
    await page.emulateMedia({ colorScheme });
    const backdrop = page.locator('[data-workspace-chrome]');
    assert.match(
      await backdrop.evaluate((el) => getComputedStyle(el).backgroundImage),
      /^radial-gradient\(/,
    );
    const surface = await sessions.locator('.canvas-tool-body').evaluate((el) => {
      const frame = el.closest('.canvas-tool');
      return {
        topInset: el.getBoundingClientRect().top - frame.getBoundingClientRect().top,
        inset: el.getBoundingClientRect().left - frame.getBoundingClientRect().left,
        listFill: getComputedStyle(el.querySelector('.workspace-surface')).backgroundColor,
        fill: getComputedStyle(el).backgroundColor,
        frame: getComputedStyle(frame).backgroundColor,
        outline: getComputedStyle(frame).outlineStyle,
      };
    });
    assert.equal(surface.topInset, 1);
    assert.equal(surface.inset, 1);
    assert.equal(surface.fill, 'rgba(0, 0, 0, 0)');
    assert.equal(surface.listFill, surface.fill);
    assert.notEqual(surface.frame, surface.fill);
    assert.equal(surface.outline, 'none');
    assert.equal(
      await page.locator('.host-header').evaluate((el) => getComputedStyle(el).backgroundColor),
      'rgba(0, 0, 0, 0)',
    );
  }
  await actionTray.getByRole('button', { name: 'Settings' }).click();
  await page.getByRole('button', { name: 'Appearance', exact: true }).click();
  assert.equal(await page.title(), 'Settings — UI preview · sample data');
  const header = page.locator('.workspace-header');
  const densityRail = page.locator('.canvas-tools');
  const compactHeader = await header.boundingBox();
  const compactRail = await densityRail.boundingBox();
  await page.getByRole('combobox').filter({ hasText: 'Compact' }).click();
  await page.getByRole('option', { name: 'Comfortable', exact: true }).click();
  assert.ok((await header.boundingBox()).height > compactHeader.height);
  assert.ok((await densityRail.boundingBox()).width > compactRail.width);
  await page.getByRole('combobox').filter({ hasText: 'Comfortable' }).click();
  await page.getByRole('option', { name: 'Compact', exact: true }).click();
  await page.getByRole('combobox', { name: 'Sidebar position' }).click();
  await page.getByRole('option', { name: 'Right', exact: true }).click();
  await page
    .getByRole('dialog', { name: 'Settings' })
    .getByRole('button', { name: 'Close' })
    .click();
  const [rightRail, rightTool, leftEditor] = await Promise.all(
    [tools, sessions, editor].map((part) => part.boundingBox()),
  );
  assert.ok(leftEditor.x + leftEditor.width <= rightTool.x + 1);
  assert.ok(rightTool.x + rightTool.width <= rightRail.x + 1);
  await tools.getByRole('button', { name: 'Show sessions' }).click({ button: 'right' });
  await page.getByRole('menuitem', { name: 'Move sidebar to bottom' }).click();
  const lower = await sessions.boundingBox();
  const upper = await editor.boundingBox();
  assert.ok(upper.y + upper.height <= lower.y + 1);
  const bottomRail = await tools.boundingBox();
  assert.ok(lower.y + lower.height <= bottomRail.y + 1);
  const firstTool = await focusTool.boundingBox();
  const lastTool = await tools.getByRole('button', { name: 'Show sessions' }).boundingBox();
  const iconGroupCenter = (firstTool.x + lastTool.x + lastTool.width) / 2;
  assert.ok(Math.abs(iconGroupCenter - (bottomRail.x + bottomRail.width / 2)) <= 1);
  await tools.getByRole('button', { name: 'Show sessions' }).click({ button: 'right' });
  await page.getByRole('menuitem', { name: 'Move sidebar to left' }).click();
  await tools.getByRole('button', { name: 'Show files' }).click();
  await page.locator('[data-path="README.md"]').dblclick();
  await page.waitForSelector('.puddle-hidden-diff-controller', { state: 'attached' });
  for (const width of [760, 1440, 760, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.waitForFunction(
      (n) => document.querySelectorAll('.control-tray-vertical').length === n,
      width === 760 ? 2 : 0,
    );
    await page.waitForFunction(
      (count) => document.querySelectorAll('.puddle-hidden-diff-controller').length === count,
      width === 760 ? 0 : 1,
    );
  }
  assert.deepEqual(errors, []);
  console.log('Repeated editor teardown at responsive breakpoints passes.');
  await tools.getByRole('button', { name: 'Show search', exact: true }).click();
  await page.getByPlaceholder('Search files and contents').fill('App');
  await page
    .locator('button[title="packages/web/src/App.tsx"] img[src$="react_ts.svg"]')
    .first()
    .waitFor();
  await tools.getByRole('button', { name: 'Show changes', exact: true }).click();
  await page
    .locator('button[title="packages/web/src/App.tsx"] img[src$="react_ts.svg"]')
    .first()
    .waitFor();
  await tools.getByRole('button', { name: 'Show worktrees', exact: true }).click();
  await page.getByText('clone', { exact: true }).waitFor();
  await tools.getByRole('button', { name: 'Show files', exact: true }).click();
  await page.locator('[data-path="examples"]').click();
  await page.locator('[data-path="examples/preview.ipynb"]').dblclick();
  await page
    .locator('[aria-roledescription="draggable"]')
    .filter({ has: page.locator('img[src$="jupyter.svg"]') })
    .hover();
  await page.getByRole('button', { name: 'Show notebook', exact: true }).click();
  const geometry = await page
    .locator('.canvas-source [data-pane-view]')
    .first()
    .evaluate((body) => {
      const pane = body.closest('[data-workspace-pane]');
      const tab = pane.querySelector('[data-pane-tab]');
      const surface = body.closest('.workspace-surface');
      const bounds = surface.getBoundingClientRect();
      return {
        stripHeight: tab.parentElement.getBoundingClientRect().height,
        paneBorder: getComputedStyle(pane).borderTop,
        sidebarBorder: getComputedStyle(document.querySelector('.canvas-tool')).borderTop,
        divider: getComputedStyle(tab.parentElement).boxShadow,
        inset: body.getBoundingClientRect().left - pane.getBoundingClientRect().left,
        tabGap: body.getBoundingClientRect().top - tab.getBoundingClientRect().bottom,
        radius: parseFloat(getComputedStyle(surface).borderTopLeftRadius),
        squareCorner: surface.contains(document.elementFromPoint(bounds.left + 1, bounds.top + 1)),
      };
    });
  assert.equal(geometry.inset, 1);
  assert.equal(geometry.tabGap, 2);
  assert.equal(geometry.stripHeight, 30);
  assert.equal(geometry.paneBorder, geometry.sidebarBorder);
  const borderColour = geometry.paneBorder.replace(/^1px solid /, '');
  assert.ok(geometry.divider.includes(borderColour));
  assert.ok(geometry.radius > 0);
  assert.equal(geometry.squareCorner, false);
  await page.getByRole('group', { name: 'Add notebook cells' }).waitFor();
  await page.getByRole('button', { name: 'Add Markdown cell', exact: true }).click();

  await page.locator('[data-path="examples/preview.pdf"]').dblclick();
  const zoomTray = page.getByRole('group', { name: 'PDF zoom' });
  await zoomTray.waitFor();
  const pdfBounds = await page.getByRole('region', { name: 'PDF document' }).boundingBox();
  const trayBounds = await zoomTray.boundingBox();
  assert.ok(
    trayBounds.y >= pdfBounds.y &&
      trayBounds.y + trayBounds.height <= pdfBounds.y + pdfBounds.height &&
      trayBounds.x >= pdfBounds.x &&
      trayBounds.x + trayBounds.width <= pdfBounds.x + pdfBounds.width,
    'PDF zoom tray stays inside the visible document viewport',
  );
  await page.getByRole('button', { name: 'Zoom in', exact: true }).click();

  await page.evaluate(async () => {
    const { currentProfileId } = await import('/src/features/profile/profile-store.ts');
    const { updateClientSettings } = await import('/src/lib/settings/client-settings.ts');
    const { queryClient } = await import('/src/lib/queries/client.ts');
    updateClientSettings({ projectBasedLayout: false });
    const profile = currentProfileId();
    queryClient.setQueryData(
      ['layouts', profile, 'none'],
      [
        {
          id: 41,
          name: 'Review layout',
          scope: 'profile',
          profile_id: profile,
          project_id: null,
          layout_tree: null,
          active_session: null,
        },
      ],
    );
  });
  await page.waitForFunction(() => document.title === 'Editor — UI preview · sample data');
  await actionTray.getByRole('button', { name: 'Layouts' }).click();
  await page.getByText('Review layout', { exact: true }).click();
  await page.getByRole('button', { name: 'Load', exact: true }).click();
  await page.waitForFunction(() => document.title === 'Review layout — UI preview · sample data');
  await page.getByRole('link', { name: /all projects/i }).click();
  await page.getByRole('heading', { name: 'Projects', exact: true }).waitFor();
  assert.equal(await page.locator('header.host-header').count(), 0);
  await page.getByText('UI preview · sample data', { exact: true }).waitFor();
  await page.waitForFunction(() => document.title === 'Home — UI preview · sample data');
  const homeControls = page.getByRole('group', { name: 'Project actions' });
  await homeControls.getByRole('button', { name: 'Settings' }).click();
  const settings = page.getByRole('dialog', { name: 'Settings' });
  assert.equal(await page.title(), 'Settings — UI preview · sample data');
  await settings.getByRole('button', { name: 'Close', exact: true }).click();
  assert.equal(await page.title(), 'Home — UI preview · sample data');
  await homeControls.locator('.profile-trigger').click();
  await page.getByRole('dialog').waitFor();
  await page.keyboard.press('Escape');
  await page.evaluate(async () => {
    const { profileStore } = await import('/src/features/profile/profile-store.ts');
    profileStore.set(null);
  });
  await page.waitForFunction(() => document.title === 'Choose Profile — UI preview · sample data');
  assert.deepEqual(errors, []);
  console.log(
    'Search/Changes icons, worktree rows, notebook add-cell tray and PDF zoom tray pass.',
  );
} finally {
  await browser.close();
}
