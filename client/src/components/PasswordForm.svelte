<script>
  import { createEventDispatcher } from 'svelte';
  export let custom = false;
  export let password = '';

  let inputType = 'password';
  let showPassword = false;
  let passwordInput;
  const dispatch = createEventDispatcher();

  function generatePassword() {
    dispatch('password', { text: password, custom });
  }

  function inputTypeAction(node) {
    node.type = custom ? 'text' : inputType;
  }

  function toggleInputType() {
    showPassword = !showPassword;
    inputType = showPassword ? 'text' : 'password';
    passwordInput.type = inputType;
  }
</script>

<div class="generate-box">
  <form class="generate" on:submit|preventDefault={generatePassword}>
    <label class="field-label" for={custom ? 'custom-service' : 'master-password'}>{custom ? 'Service name' : 'Master password'}</label>
    <div class="input-wrap">
      <input
        id={custom ? 'custom-service' : 'master-password'}
        use:inputTypeAction
        bind:this={passwordInput}
        placeholder={custom ? 'e.g. Acme Banking' : 'Enter your master password'}
        aria-label={custom ? 'Service name' : 'Master password'}
        bind:value={password}
        autocomplete={custom ? 'off' : 'current-password'}
        autocapitalize="none"
        spellcheck="false"
        required
      />
      {#if !custom}
        <button class="inputToggle" type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword} on:click={toggleInputType}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>{#if showPassword}<path d="m4 4 16 16"/>{/if}</svg>
        </button>
      {/if}
    </div>
    <button class="submit" type="submit"><span>{custom ? 'Generate password' : 'Generate passwords'}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
  </form>
</div>

<style>
  .generate-box { width:100%; text-align:left; }
  .generate { display:flex; flex-direction:column; gap:10px; width:100%; max-width:600px; margin:0 auto; }
  .field-label { color:var(--theme-textColor); font-size:12px; font-weight:700; }
  .input-wrap { position:relative; }
  input { display:block; width:100%; min-width:0; height:54px; padding:0 54px 0 16px; border:1px solid var(--line); border-radius:13px; background:var(--theme-background); color:var(--theme-textColor); font-size:16px; font-weight:500; outline:none; transition:border-color .2s, box-shadow .2s; }
  input::placeholder { color:var(--muted); font-weight:400; opacity:.8; }
  input:focus-visible { border-color:var(--theme-primaryColor); box-shadow:0 0 0 4px color-mix(in srgb,var(--theme-primaryColor) 14%,transparent); outline:none; }
  .inputToggle { position:absolute; top:5px; right:5px; display:grid; place-items:center; width:44px; height:44px; border:0; border-radius:10px; background:transparent; color:var(--muted); cursor:pointer; }
  .inputToggle:hover { background:var(--theme-backgroundHover); color:var(--theme-textColor); }
  .inputToggle svg { width:21px; fill:none; stroke:currentColor; stroke-width:1.7; stroke-linecap:round; stroke-linejoin:round; }
  .submit { display:flex; align-items:center; justify-content:center; gap:12px; width:100%; min-height:54px; margin-top:6px; padding:0 20px; border:0; border-radius:13px; background:var(--theme-primaryColor); color:white; font-weight:750; cursor:pointer; box-shadow:0 8px 20px color-mix(in srgb,var(--theme-primaryColor) 24%,transparent); transition:transform .18s, box-shadow .18s, filter .18s; }
  .submit:hover { transform:translateY(-2px); box-shadow:0 12px 24px color-mix(in srgb,var(--theme-primaryColor) 30%,transparent); filter:saturate(1.08); }
  .submit:active { transform:translateY(0) scale(.99); }
  .submit svg { width:18px; fill:none; stroke:currentColor; stroke-width:2; stroke-linecap:round; stroke-linejoin:round; transition:transform .2s; }.submit:hover svg { transform:translateX(3px); }
  @media (prefers-reduced-motion: reduce) { input,.submit,.submit svg { transition-duration:.01ms; } }
</style>
