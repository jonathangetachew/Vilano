<script>
  import ThemeToggle from '../utils/ThemeToggle.svelte';
  export let name;
</script>

<header class="site-header">
  <div class="header-inner">
    <a class="brand" href="#main-content" aria-label={`${name} home`}>
      <span class="brand-mark" aria-hidden="true">v</span>
      <span>{name}<small>PRIVATE PASSWORDS</small></span>
    </a>
    <div class="header-tools"><span class="local-badge"><i></i> Generated on this device</span><ThemeToggle /></div>
  </div>
</header>

<style>
  .site-header { position: sticky; top: 0; z-index: 5; padding: max(12px, env(safe-area-inset-top)) max(20px, env(safe-area-inset-right)) 12px max(20px, env(safe-area-inset-left)); background: color-mix(in srgb, var(--theme-background) 92%, transparent); backdrop-filter: blur(18px); border-bottom: 1px solid var(--line); }
  .header-inner { max-width: 1120px; margin: auto; display: flex; align-items: center; justify-content: space-between; min-height: 44px; }
  .brand { display: inline-flex; align-items: center; gap: 11px; color: var(--theme-textColor); text-decoration: none; font-weight: 760; letter-spacing: -.04em; font-size: 18px; }
  .brand-mark { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 12px; background: var(--theme-primaryColor); color: white; font-size: 24px; font-weight: 800; font-family: Georgia, serif; box-shadow: 0 6px 16px color-mix(in srgb, var(--theme-primaryColor) 32%, transparent); }
  small { display: block; margin-top: 2px; font-size: 8px; letter-spacing: .13em; color: var(--muted); font-weight: 700; }
  .header-tools { display: flex; align-items: center; gap: 18px; }
  .local-badge { display: flex; align-items: center; gap: 8px; color: var(--muted); font-size: 12px; font-weight: 600; }
  .local-badge i { width: 7px; height: 7px; border-radius: 50%; background: #45ae7a; box-shadow: 0 0 0 3px rgba(69,174,122,.13); }
  @media (max-width: 520px) { .site-header { padding-right: max(16px, env(safe-area-inset-right)); padding-left: max(16px, env(safe-area-inset-left)); } .local-badge { display: none; } }
</style>
