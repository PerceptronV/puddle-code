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
- Give the desktop editor a left tool rail for Focus, Files, Search, Changes, Worktrees and Sessions. Dock the selected panel between the rail and the editor or below the editor. Give the sidebar a continuous fill and inset editor and terminal content inside rounded frames.
- Remove island outlines throughout the UI and use a transparent workspace bar without vertical dividers. On the homepage, place Settings and Profile beside the project actions and omit the workspace bar.

#### Fixed

- Keep the live development workspace able to load terminals when the sample preview starts or restarts.
