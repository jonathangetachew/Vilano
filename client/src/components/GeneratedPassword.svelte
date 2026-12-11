<script>
  export let pwd;
  let copyMessage = '';

  async function copyPassword() {
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard access is unavailable.');
      await navigator.clipboard.writeText(pwd.password);
      copyMessage = 'Password copied';
    } catch (error) {
      copyMessage = 'Unable to copy password';
    }
  }
</script>

<article class="password-card" role="listitem">
  <div class="service-icon" aria-hidden="true">{(pwd.service || '?').slice(0, 1).toUpperCase()}</div>
  <div class="password-info"><h3>{pwd.service}</h3><output>{pwd.password}</output></div>
  <button class="clipboard" type="button" aria-label={'Copy password for ' + pwd.service} title="Copy password" on:click={copyPassword}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3"/></svg>
  </button>
  <span class="copy-status" role="status" aria-live="polite">{copyMessage}</span>
</article>

<style>
  .password-card { position:relative; display:flex; align-items:center; gap:14px; min-width:0; min-height:94px; padding:16px; border:1px solid var(--line); border-radius:17px; background:var(--surface); box-shadow:0 6px 20px rgba(24,39,63,.045); transition:transform .2s, box-shadow .2s, border-color .2s; animation: card-in .35s ease both; }
  .password-card:hover { transform:translateY(-2px); border-color:color-mix(in srgb,var(--theme-primaryColor) 42%,var(--line)); box-shadow:0 12px 28px rgba(24,39,63,.09); }
  .service-icon { flex:0 0 auto; display:grid; place-items:center; width:44px; height:44px; border-radius:14px; background:color-mix(in srgb,var(--theme-secondaryColor) 16%,transparent); color:var(--theme-secondaryColor); font-size:17px; font-weight:800; }
  .password-info { flex:1; min-width:0; text-align:left; }
  h3 { margin:0 0 8px; font-size:13px; font-weight:750; }
  output { display:block; overflow-wrap:anywhere; color:var(--muted); font-family:ui-monospace,SFMono-Regular,Menlo,monospace; font-size:12px; letter-spacing:.005em; line-height:1.45; }
  .clipboard { flex:0 0 auto; display:grid; place-items:center; width:44px; height:44px; border:1px solid var(--line); border-radius:12px; background:var(--theme-background); color:var(--theme-textColor); cursor:pointer; transition:background .18s,transform .18s,border-color .18s; }
  .clipboard:hover { background:color-mix(in srgb,var(--theme-primaryColor) 10%,var(--theme-background)); border-color:color-mix(in srgb,var(--theme-primaryColor) 42%,var(--line)); transform:scale(1.04); }
  .clipboard svg { width:19px; fill:none; stroke:currentColor; stroke-width:1.7; stroke-linecap:round; stroke-linejoin:round; }
  .copy-status { position:absolute; right:70px; bottom:5px; color:#369768; font-size:10px; }
  @keyframes card-in { from { opacity:0; transform:translateY(7px); } to { opacity:1; transform:translateY(0); } }
  @media (prefers-reduced-motion: reduce) { .password-card { animation:none; transition:none; } .clipboard { transition:none; } }
</style>
