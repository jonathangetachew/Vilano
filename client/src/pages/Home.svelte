<script>
  import { onMount } from 'svelte';
  import superFly from '../superFly';
  import { deriveMasterKey, generatePassword } from '../utils/passwords';
  import PasswordForm from '../components/PasswordForm.svelte';
  import GeneratedPasswords from '../components/GeneratedPasswords.svelte';

  export let apiUrl;
  export let errorMessage;
  export let passwords;

  let viewWidth = 0;
  let mainPassword = '';
  let customService = '';
  let customPassword = {};
  let showCustomPasswordOutput = false;
  let passwordGenerationInitiated = false;
  let passwordKey;

  onMount(async () => {
    try {
      const res = await fetch(apiUrl);
      console.log(`Backend at (${apiUrl}) working? ${res.ok}`);
    } catch (error) {
      console.warn('Password service is temporarily unavailable.');
    }
  });

  async function getCustomPassword() {
    if (!passwordKey) throw new Error(errorMessage);
    return [await generatePassword(passwordKey, customService)];
  }

  async function getPasswords() {
    passwordKey = await deriveMasterKey(mainPassword);
    const res = await fetch(`${apiUrl}/services`);
    if (res.ok) {
      const services = await res.json();
      return Promise.all(services.map((service) => generatePassword(passwordKey, service)));
    }
    throw new Error(errorMessage);
  }

  function handleMainPasswordApiEvent(e) {
    if (e.detail.text) {
      passwordGenerationInitiated = true;
      showCustomPasswordOutput = false;
      mainPassword = e.detail.text;
      passwords = getPasswords();
    }
  }

  function handleCustomPasswordApiEvent(e) {
    if (e.detail.text) {
      customService = e.detail.text;
      customPassword = getCustomPassword();
      showCustomPasswordOutput = true;
    }
  }

  function handlePasswordFormEvent(e) {
    if (e.detail.custom) handleCustomPasswordApiEvent(e);
    else handleMainPasswordApiEvent(e);
  }
</script>

<div class:has-results={passwordGenerationInitiated} class="page" bind:clientWidth={viewWidth}>
  {#if !passwordGenerationInitiated}
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="eyebrow"><span></span> YOUR PASSWORDS, REIMAGINED</p>
        <h1 id="hero-title">One secret.<br /><em>Every account.</em></h1>
        <p class="intro-copy">Create strong, unique passwords for your services. Your master password stays on this device.</p>
      </div>
      <div class="form-card" in:superFly={{ y: 18, duration: 500 }}>
        <div class="card-heading"><span class="step">01</span><div><h2>Start with your master password</h2><p>It never leaves your browser.</p></div></div>
        <PasswordForm on:password={handlePasswordFormEvent} />
        <div class="privacy-note"><span aria-hidden="true">✳</span> Private by design <i></i> No account needed</div>
      </div>
      <div class="hero-decoration" aria-hidden="true"><span>✳</span><span>•••</span></div>
    </section>
  {:else}
    <section class="results-shell" aria-label="Password workspace" in:superFly={{ y: 12, duration: 450 }}>
      <div class="workspace-intro">
        <div><p class="eyebrow"><span></span> YOUR PASSWORD WORKSPACE</p><h1>All your accounts,<br class="mobile-break" /> one secure place.</h1><p class="intro-copy">Generated privately on this device. Copy a password when you need it.</p></div>
        <div class="master-card"><span class="lock-icon" aria-hidden="true">⌑</span><div><small>MASTER PASSWORD</small><strong>Protected</strong></div><span class="secure-dot" aria-label="Protected"></span></div>
      </div>
      <div class="form-card compact"><div class="card-heading"><span class="step">↻</span><div><h2>Update master password</h2><p>Regenerate your service passwords.</p></div></div><PasswordForm on:password={handlePasswordFormEvent} password={mainPassword} /></div>
      <GeneratedPasswords on:password={handlePasswordFormEvent} {passwords} {customPassword} {showCustomPasswordOutput} />
      <p class="workspace-footnote">Your master password is used only to derive passwords in your browser.</p>
    </section>
  {/if}
</div>

<style>
  .page { position: relative; min-height: calc(100dvh - 70px); padding: clamp(30px, 6vw, 74px) max(20px, env(safe-area-inset-right)) 60px max(20px, env(safe-area-inset-left)); overflow: hidden; }
  .hero, .results-shell { position: relative; max-width: 1050px; margin: 0 auto; }
  .hero { min-height: min(690px, calc(100dvh - 150px)); display: grid; grid-template-columns: 1fr minmax(360px, 440px); align-items: center; gap: clamp(40px, 8vw, 100px); }
  .hero-copy { position: relative; z-index: 1; }
  .eyebrow { display:flex; align-items:center; gap:9px; margin:0 0 24px; color:var(--muted); font-size:11px; font-weight:800; letter-spacing:.13em; }
  .eyebrow span { width:7px; height:7px; border-radius:50%; background:var(--theme-primaryColor); box-shadow:0 0 0 5px color-mix(in srgb,var(--theme-primaryColor) 13%,transparent); }
  h1 { margin:0; font-size:clamp(48px, 6.2vw, 78px); line-height:.99; letter-spacing:-.065em; font-weight:760; }
  h1 em { color:var(--theme-primaryColor); font-style:normal; }
  .intro-copy { max-width:420px; margin:22px 0 0; color:var(--muted); font-size:16px; line-height:1.65; }
  .form-card { position:relative; z-index:1; padding:30px; border:1px solid var(--line); border-radius:24px; background:var(--surface); box-shadow:var(--shadow); animation: card-arrive .55s cubic-bezier(.2,.75,.25,1) both; }
  .card-heading { display:flex; align-items:flex-start; gap:13px; margin-bottom:24px; text-align:left; }
  .step { flex:0 0 auto; display:grid; place-items:center; width:34px; height:34px; border-radius:11px; background:color-mix(in srgb,var(--theme-primaryColor) 13%,transparent); color:var(--theme-primaryColor); font-size:12px; font-weight:800; }
  h2 { margin:0 0 4px; font-size:16px; letter-spacing:-.02em; }
  .card-heading p { margin:0; color:var(--muted); font-size:13px; }
  .privacy-note { display:flex; justify-content:center; align-items:center; gap:9px; margin-top:20px; color:var(--muted); font-size:11px; font-weight:600; }
  .privacy-note span { color:var(--theme-primaryColor); font-size:15px; }
  .privacy-note i { width:3px; height:3px; border-radius:50%; background:var(--muted); }
  .hero-decoration { pointer-events:none; position:absolute; right:42%; bottom:9%; color:color-mix(in srgb,var(--theme-primaryColor) 30%,transparent); }
  .hero-decoration span:first-child { font-size:56px; }.hero-decoration span:last-child { position:absolute; top:-25px; left:58px; letter-spacing:9px; }
  .results-shell { padding-top:6px; }
  .workspace-intro { display:flex; justify-content:space-between; align-items:flex-end; gap:24px; margin-bottom:32px; }
  .workspace-intro .eyebrow { margin-bottom:15px; }.workspace-intro h1 { font-size:clamp(36px,5vw,56px); line-height:1.03; }.workspace-intro .intro-copy { margin-top:12px; font-size:14px; }
  .master-card { flex:0 0 auto; display:flex; align-items:center; gap:12px; min-width:190px; padding:14px 16px; border:1px solid var(--line); border-radius:16px; background:var(--surface); }
  .lock-icon { display:grid; place-items:center; width:38px; height:38px; border-radius:12px; background:color-mix(in srgb,#45ae7a 14%,transparent); color:#369768; font-size:23px; }.master-card small,.master-card strong { display:block; }.master-card small { color:var(--muted); font-size:9px; letter-spacing:.1em; font-weight:800; }.master-card strong { margin-top:3px; font-size:13px; }.secure-dot { margin-left:auto; width:7px; height:7px; border-radius:50%; background:#45ae7a; }
  .compact { display:flex; align-items:center; gap:24px; padding:12px 18px; margin-bottom:30px; border-radius:18px; box-shadow:none; }.compact .card-heading { flex:0 0 240px; align-items:center; margin:0; }.compact .step { font-size:17px; }.compact :global(.generate-box) { padding:0; }.compact :global(.generate) { max-width:none; display:flex; gap:10px; }.compact :global(.generate input) { text-align:left; }
  .workspace-footnote { margin:30px 0 0; text-align:center; color:var(--muted); font-size:12px; }
  @keyframes card-arrive { from { opacity:0; transform:translateY(10px) scale(.99); } to { opacity:1; transform:translateY(0) scale(1); } }
  @media (max-width: 760px) { .page { padding-top:36px; }.hero { min-height:auto; display:flex; flex-direction:column; align-items:stretch; gap:30px; }.hero-copy { padding:12px 4px 0; } h1 { font-size:clamp(48px, 13vw, 72px); }.intro-copy { font-size:15px; }.form-card { padding:22px 18px; border-radius:20px; }.hero-decoration { right:4%; top:15px; bottom:auto; }.hero-decoration span:first-child { font-size:38px; }.workspace-intro { align-items:flex-start; flex-direction:column; }.workspace-intro h1 { font-size:42px; }.master-card { width:100%; }.compact { display:block; }.compact .card-heading { margin-bottom:8px; }.results-shell { padding-top:0; } }
  @media (max-width: 420px) { .page { padding-left:max(16px,env(safe-area-inset-left)); padding-right:max(16px,env(safe-area-inset-right)); }.eyebrow { font-size:9px; }.card-heading { gap:10px; }.compact { padding:15px 14px; }.workspace-intro h1 { font-size:38px; } }
  @media (prefers-reduced-motion: reduce) { .form-card { animation:none; } }
</style>
