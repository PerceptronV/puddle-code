import { useState } from 'react';
import { Button } from '../../../components/ui/button';
import { BackgroundSettings } from '../../host/background/BackgroundSettings';
import { HostAppearance } from './host-appearance';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../../components/ui/select';
import { Switch } from '../../../components/ui/switch';
import {
  DEFAULT_CLIENT_SETTINGS,
  isSidebarPosition,
  SIDEBAR_POSITIONS,
  updateClientSettings,
  useClientSettings,
} from '../../../lib/settings/client-settings';
import { CURSOR_PACKAGES, type CursorPackageId } from '../../../lib/appearance/cursor-packages';
import { applyTheme, storedPreference, type ThemePreference } from '../../../lib/appearance/theme';
import { SectionTitle, SettingRow } from '../parts';
import { FontSettings } from './font-settings';
import {
  desktopProjectLayoutMode,
  requestDesktopProjectLayoutMode,
} from '../../windows/use-desktop-state';

export function AppearanceSection() {
  const settings = useClientSettings();
  const [themePref, setThemePref] = useState<ThemePreference>(storedPreference());

  function restoreDefaults() {
    const defaults = DEFAULT_CLIENT_SETTINGS;
    setThemePref('system');
    applyTheme('system');
    requestDesktopProjectLayoutMode(defaults.projectBasedLayout);
    updateClientSettings({
      uiFont: defaults.uiFont,
      uiFontSize: defaults.uiFontSize,
      terminalFont: defaults.terminalFont,
      terminalFontSize: defaults.terminalFontSize,
      editorFont: defaults.editorFont,
      editorFontSize: defaults.editorFontSize,
      cursorPackage: defaults.cursorPackage,
      density: defaults.density,
      sidebarPosition: 'left',
      projectBasedLayout: defaults.projectBasedLayout,
      showAllProjectSessions: defaults.showAllProjectSessions,
      translucentPanels: defaults.translucentPanels,
      reduceMotion: defaults.reduceMotion,
      showHostOnFocus: defaults.showHostOnFocus,
    });
  }

  return (
    <div>
      <SectionTitle>Appearance</SectionTitle>
      <SettingRow label="Theme">
        <Select
          value={themePref}
          onValueChange={(value) => {
            setThemePref(value as ThemePreference);
            applyTheme(value as ThemePreference);
          }}
        >
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="dark">Dark</SelectItem>
            <SelectItem value="light">Light</SelectItem>
            <SelectItem value="system">System</SelectItem>
          </SelectContent>
        </Select>
      </SettingRow>
      <SettingRow
        label="Translucent panels"
        description="Show a softly blurred workspace background through the sidebar, editors and terminals."
        htmlFor="translucent-panels"
      >
        <Switch
          id="translucent-panels"
          checked={settings.translucentPanels}
          onCheckedChange={(translucentPanels) => updateClientSettings({ translucentPanels })}
        />
      </SettingRow>
      <SettingRow label="Cursor style">
        <Select
          value={settings.cursorPackage}
          onValueChange={(value) =>
            updateClientSettings({ cursorPackage: value as CursorPackageId })
          }
        >
          <SelectTrigger className="w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {CURSOR_PACKAGES.map((cursorPackage) => (
              <SelectItem key={cursorPackage.id} value={cursorPackage.id}>
                {cursorPackage.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </SettingRow>
      <FontSettings />
      <SettingRow label="Density">
        <Select
          value={settings.density}
          onValueChange={(value) =>
            updateClientSettings({ density: value as 'compact' | 'comfortable' })
          }
        >
          <SelectTrigger className="w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="compact">Compact</SelectItem>
            <SelectItem value="comfortable">Comfortable</SelectItem>
          </SelectContent>
        </Select>
      </SettingRow>
      <SettingRow
        label="Sidebar position"
        htmlFor="sidebar-position"
        description="Place the desktop tool rail and its open panel together."
      >
        <Select
          value={settings.sidebarPosition ?? 'left'}
          onValueChange={(value) => {
            if (isSidebarPosition(value)) updateClientSettings({ sidebarPosition: value });
          }}
        >
          <SelectTrigger id="sidebar-position" aria-label="Sidebar position" className="w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {SIDEBAR_POSITIONS.map((position) => (
              <SelectItem key={position} value={position}>
                {position[0]!.toUpperCase() + position.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </SettingRow>
      <SettingRow
        label="Project-based layout"
        description="Editor layouts are separated across projects."
        htmlFor="project-based-layout"
      >
        <Switch
          id="project-based-layout"
          checked={
            desktopProjectLayoutMode(settings.projectBasedLayout) ?? settings.projectBasedLayout
          }
          onCheckedChange={(checked) => {
            requestDesktopProjectLayoutMode(checked);
            updateClientSettings({ projectBasedLayout: checked });
          }}
        />
      </SettingRow>
      <SettingRow
        label="All projects in the session list"
        description="Show sessions from every project in the session list."
        htmlFor="show-all-project-sessions"
      >
        <Switch
          id="show-all-project-sessions"
          checked={settings.showAllProjectSessions}
          onCheckedChange={(checked) => updateClientSettings({ showAllProjectSessions: checked })}
        />
      </SettingRow>
      <SettingRow label="Reduced animation and motion" htmlFor="reduce-motion">
        <Switch
          id="reduce-motion"
          checked={settings.reduceMotion}
          onCheckedChange={(reduceMotion) => updateClientSettings({ reduceMotion })}
        />
      </SettingRow>
      <SettingRow
        label="Show host when returning to the window"
        description="Briefly show the host icon and name when this window or browser tab regains focus."
        htmlFor="show-host-on-focus"
      >
        <Switch
          id="show-host-on-focus"
          checked={settings.showHostOnFocus}
          onCheckedChange={(showHostOnFocus) => updateClientSettings({ showHostOnFocus })}
        />
      </SettingRow>
      <div className="mt-5 flex justify-end">
        <Button variant="secondary" onClick={restoreDefaults}>
          Restore to defaults
        </Button>
      </div>
      <div className="mt-5">
        <SectionTitle note="Host appearance stays outside Settings Sync.">Host</SectionTitle>
        <HostAppearance />
        <BackgroundSettings />
      </div>
    </div>
  );
}
