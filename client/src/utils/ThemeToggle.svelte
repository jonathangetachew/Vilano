<script>
  import { getContext } from 'svelte';

  const { mode, setMode } = getContext('theme');

  const choices = [
    { value: 'system', label: 'System', icon: 'system' },
    { value: 'light', label: 'Light', icon: 'sun' },
    { value: 'dark', label: 'Dark', icon: 'moon' },
  ];

  function selectMode(value) {
    setMode(value);
  }
</script>

<div class="theme-control">
  <span class="theme-label" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 2.5v2M12 19.5v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2.5 12h2m15 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </svg>
    <span>Theme</span>
  </span>

  <div class="theme-options" role="group" aria-label="Choose color theme">
    {#each choices as choice}
      <button
        class:active={$mode === choice.value}
        type="button"
        aria-label={`${choice.label} theme`}
        aria-pressed={$mode === choice.value}
        title={`${choice.label} theme`}
        on:click={() => selectMode(choice.value)}
      >
        {#if choice.icon === 'system'}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="3.5" y="4" width="17" height="12" rx="2" />
            <path d="M8 20h8m-4-4v4" />
          </svg>
        {:else if choice.icon === 'sun'}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
          </svg>
        {:else}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z" />
          </svg>
        {/if}
        <span class="visually-hidden">{choice.label}</span>
        <span class="selection-indicator" aria-hidden="true"></span>
      </button>
    {/each}
  </div>
</div>

<style>
  .theme-control { display: inline-flex; align-items: center; gap: 10px; min-height: 48px; padding: 4px 6px 4px 12px; border: 1px solid var(--line); border-radius: 16px; background: var(--surface-raised); box-shadow: 0 5px 18px rgba(15, 25, 40, .07); }
  .theme-label { display: inline-flex; align-items: center; gap: 7px; color: var(--muted); font-size: 11px; font-weight: 750; letter-spacing: .06em; text-transform: uppercase; white-space: nowrap; }
  .theme-label svg { width: 17px; height: 17px; color: var(--theme-primaryColor); }
  .theme-options { display: inline-flex; align-items: center; gap: 2px; padding: 3px; border-radius: 12px; background: color-mix(in srgb, var(--theme-background) 66%, var(--surface-raised)); }
  button { position: relative; display: inline-grid; place-items: center; width: 38px; height: 38px; padding: 0; border: 1px solid transparent; border-radius: 10px; background: transparent; color: var(--muted); cursor: pointer; transition: background-color .18s ease, border-color .18s ease, color .18s ease, transform .18s ease; }
  button svg { width: 19px; height: 19px; }
  button:hover { color: var(--theme-textColor); transform: translateY(-1px); }
  button.active { border-color: color-mix(in srgb, var(--theme-primaryColor) 38%, var(--line)); background: color-mix(in srgb, var(--theme-primaryColor) 14%, var(--surface-raised)); color: var(--theme-primaryColor); box-shadow: 0 2px 8px color-mix(in srgb, var(--theme-primaryColor) 12%, transparent); }
  .selection-indicator { position: absolute; right: 5px; bottom: 4px; width: 4px; height: 4px; border-radius: 50%; background: transparent; }
  button.active .selection-indicator { background: var(--theme-secondaryColor); box-shadow: 0 0 0 2px var(--surface-raised); }
  button:focus-visible { outline: 3px solid var(--theme-secondaryColor); outline-offset: 2px; }
  .visually-hidden { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
  @media (max-width: 420px) { .theme-control { gap: 6px; padding-left: 8px; } .theme-label { font-size: 10px; } button { width: 44px; height: 44px; } }
  @media (prefers-reduced-motion: reduce) { button { transition: none; } button:hover { transform: none; } }
</style>
