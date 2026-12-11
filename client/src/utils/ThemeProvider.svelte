<script>
  import { onMount, setContext } from 'svelte';
  import { writable } from 'svelte/store';
  import presets from '../themes.js';

  export let themes = [...presets];

  const preferenceKey = 'vilano-theme-mode';
  const validModes = ['system', 'light', 'dark'];
  const getTheme = (name) => themes.find((theme) => theme.name === name);

  function readSavedMode() {
    if (typeof window === 'undefined') return 'system';

    try {
      const savedMode = window.localStorage.getItem(preferenceKey);
      return validModes.includes(savedMode) ? savedMode : 'system';
    } catch (error) {
      return 'system';
    }
  }

  function resolveThemeName(mode) {
    if (mode !== 'system') return mode;
    const systemPrefersDark =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    return systemPrefersDark ? 'dark' : 'light';
  }

  let currentMode = readSavedMode();
  const Theme = writable(getTheme(resolveThemeName(currentMode)));
  const Mode = writable(currentMode);

  function setRootColors(theme) {
    Theme.set(theme);
    document.documentElement.style.colorScheme = theme.name;
    for (const [prop, color] of Object.entries(theme.colors)) {
      document.documentElement.style.setProperty(`--theme-${prop}`, color);
    }
    document.documentElement.style.setProperty('--theme-name', theme.name);
  }

  function applyMode(mode) {
    currentMode = mode;
    Mode.set(mode);
    setRootColors(getTheme(resolveThemeName(mode)));
  }

  function setThemeMode(mode) {
    if (!validModes.includes(mode)) return;

    try {
      window.localStorage.setItem(preferenceKey, mode);
    } catch (error) {
      // Keep the selection for this session when storage is unavailable.
    }

    applyMode(mode);
  }

  setContext('theme', {
    theme: Theme,
    mode: Mode,
    setMode: setThemeMode,
  });

  onMount(() => {
    applyMode(currentMode);

    const systemPreference = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!systemPreference) return undefined;

    const updateSystemTheme = () => {
      if (currentMode === 'system') {
        setRootColors(getTheme(resolveThemeName('system')));
      }
    };

    if (systemPreference.addEventListener) {
      systemPreference.addEventListener('change', updateSystemTheme);
      return () => systemPreference.removeEventListener('change', updateSystemTheme);
    }

    systemPreference.addListener(updateSystemTheme);
    return () => systemPreference.removeListener(updateSystemTheme);
  });
</script>

<slot />
