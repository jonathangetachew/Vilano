<script>
  import { getContext } from 'svelte';
  const { toggle } = getContext('theme');
</script>

<span class="theme-control">
  <input id="themeToggle" type="checkbox" aria-label="Toggle color theme" on:change={toggle} />
  <label for="themeToggle" class="toggle" aria-hidden="true"><span class="sun">☀</span><span class="moon">☾</span><i></i></label>
</span>

<style>
  .theme-control { display:inline-flex; width:52px; height:34px; }
  input { position:absolute; width:1px; height:1px; margin:-1px; overflow:hidden; clip:rect(0,0,0,0); white-space:nowrap; }
  .toggle { position:relative; display:flex; align-items:center; justify-content:space-between; width:52px; height:34px; padding:0 8px; border:1px solid var(--line); border-radius:999px; background:var(--surface-raised); color:var(--muted); cursor:pointer; user-select:none; }
  .toggle span { position:relative; z-index:1; font-size:14px; line-height:1; }
  .toggle i { position:absolute; top:3px; left:3px; width:26px; height:26px; border-radius:50%; background:var(--theme-background); box-shadow:0 1px 4px rgba(15,25,40,.14); transition:transform .2s cubic-bezier(.2,.75,.25,1); }
  input:checked + .toggle i { transform:translateX(18px); }
  input:focus-visible + .toggle { outline:3px solid var(--theme-secondaryColor); outline-offset:3px; }
  @media (prefers-reduced-motion: reduce) { .toggle i { transition:none; } }
</style>
