<!--
Rolling changelog for the NEXT release. Governance lives in CLAUDE.md §"Changelog discipline".
On publish: retitle [Unreleased] to [X.Y.Z] — date, archive a copy to
docs/changelogs/CHANGELOG-vX.Y.Z.md, then reset this file to this template.
Past releases: see docs/changelogs/.
-->

# Changelog

## [Unreleased]

### Frontend

#### Changed

- Show projects as folders with session activity. Open the home terminal in a centred modal that reattaches to the shell when reopened.
- Group host and project identity beside a wider, centred command palette button on a grey workspace background with a soft accent gradient behind the project name. The project switcher shows each folder in its project colour and keeps its trigger transparent. The command button is transparent at rest and shares its hover fill with the host link.
- Slim the editor header to 30px and the rail buttons to 28px at default scale. Give the desktop editor an icon-only tool rail with tooltips for Focus, Files, Search, Changes, Worktrees and Sessions. Start each tool panel directly with its content. Click the active rail icon to collapse its panel. Opening and closing the panel animate with the editor. Switching tools crossfades their content. Choose Left, Right or Bottom in Settings → Appearance or the rail icon’s context menu to move the rail and panel together. Use the default theme background for sidebar, editor and session islands. Each rounded pane contains its floating tabs and editor or session content. Remove the duplicate filename footer. Active tabs use a blue tint or the selected host accent. A faint one-pixel divider separates the tab strip from its content.
- Remove island outlines throughout the UI and use a transparent workspace bar without vertical dividers. The Projects homepage shares the editor gradient, shows the hostname beside Projects, and groups Open project, Open terminal, Settings and Profile in one toolbar.

#### Fixed

- Keep the live development workspace able to load terminals when the sample preview starts or restarts.
