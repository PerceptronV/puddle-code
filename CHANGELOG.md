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
- Group host and project identity beside a centred command palette button on a grey workspace background with a soft accent gradient behind the project name. The project switcher stays transparent on hover and while its menu is open. The command button shows its shortcut beside the label in matching type and takes a translucent fill on hover or keyboard focus.
- Give the desktop editor an icon-only left tool rail with tooltips for Focus, Files, Search, Changes, Worktrees and Sessions. Start each tool panel directly with its content. Use the active rail icon to close it, or its context menu to move it beside or below the editor. Use the default theme background for sidebar, editor and session islands. Editor content fills the rounded surface below the tabs. Remove the duplicate filename footer. Tab strips share the workspace backdrop and the active tab matches its pane.
- Remove island outlines throughout the UI and use a transparent workspace bar without vertical dividers. On the homepage, place Settings and Profile beside the project actions and omit the workspace bar.

#### Fixed

- Keep the live development workspace able to load terminals when the sample preview starts or restarts.
