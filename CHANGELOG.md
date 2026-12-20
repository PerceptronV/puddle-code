<!--
Rolling changelog for the NEXT release. Governance lives in CLAUDE.md §"Changelog discipline".
On publish: retitle [Unreleased] to [X.Y.Z] — date, archive a copy to
docs/changelogs/CHANGELOG-vX.Y.Z.md, then reset this file to this template.
Past releases: see docs/changelogs/.
-->

# Changelog

## [Unreleased]

### Frontend

#### Added

- Add “Translucent panels” in Settings → Appearance. Sidebar, text editor and session panels show a softly blurred workspace background by default. The active editor line and sidebar worktree actions also let the background show through. Turn it off for solid panels.

#### Changed

- Show projects as folders with session activity. Open the home terminal in a centred modal that reattaches to the shell when reopened.
- Group host and project identity beside a wider, centred command palette button on a grey workspace background with a soft accent gradient behind the project name. The project switcher shows each folder in its project colour and keeps its trigger transparent. The command button is transparent at rest. The host link stays transparent and shows its hostname without a tooltip.
- Use a 30px editor header and 28px rail buttons in Compact, and 34px and 32px in Comfortable, at default scale. Give the desktop editor an icon-only tool rail with tooltips for Focus, Files, Search, Changes, Worktrees and Sessions. Start each tool panel directly with its content. Click the active rail icon to collapse its panel. Opening and closing the panel animate with the editor. Switching tools crossfades their content. Choose Left, Right or Bottom in Settings → Appearance or the rail icon’s context menu to move the rail and panel together. Centre the tool icons when docked at the bottom. Use the default theme background for sidebar, editor and session islands. Each rounded pane contains its floating tabs and editor or session content. Remove the duplicate filename footer. Active tab labels are bold and use the theme accent or the selected host colour. Tabs keep their widths when selected and share the same hover fill. A faint one-pixel divider separates the tab strip from its content.
- Remove island outlines throughout the UI and use a transparent workspace bar without vertical dividers. The Projects homepage shares the editor gradient, shows the hostname beside Projects, and groups Open project, Open terminal, Settings and Profile in one toolbar.

- Limit host colour to background tints and accent highlights. Keep default text, borders and primary actions in the theme palette.

- Standardize window titles on the project name or hostname followed by “Puddle Editor”.
- Remove the Ripple setting. Sessions start in full CLI by default and keep individual divider positions.

- Preview each typeface in the UI, terminal and editor font menus beside the size fields. Bundle EB Garamond, Lato, Lora, Source Sans 3, Inconsolata and JetBrains Mono for offline use. Move host styling into Appearance with six gradients, accent- and theme-responsive Victoria Harbour, Vaughan Library (with the Head Master’s House), Club Room (Harvard Mountaineering Club), Bay Bridge, Half Moon Bay (Tunitas Creek Beach at dusk or deep blue twilight), Southwest Face (Alpamayo), Zhangjiajie and Trail Camp (Mt Whitney, with a guyed tent and dark-mode stars) vector wallpapers, and local image cropping. Restore to defaults resets general appearance and preserves host customisation. Host appearance stays outside Settings Sync.

#### Fixed

- Match the background image crop to the workspace aspect ratio when opening, resizing or resetting the selection.
- Anchor the system colour picker to its custom swatch, including in scrolled Appearance settings.
- Hide other project headings in the Sessions sidebar when “All projects in the session list” is off.
- Keep the live development workspace able to load terminals when the sample preview starts or restarts.
