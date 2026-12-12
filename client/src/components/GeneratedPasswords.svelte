<script>
  import { fade } from 'svelte/transition';

  import PasswordForm from './PasswordForm.svelte';
  import GeneratedPassword from './GeneratedPassword.svelte';

  export let passwords = [];
  export let customPassword;
  export let showCustomPasswordOutput;
  const fadeDuration =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 0
      : 220;
</script>

<section class="generated" aria-label="Generated passwords">
  <div class="section-heading"><div><p class="eyebrow">YOUR PASSWORDS</p><h2>Ready when you are<span>.</span></h2></div><span class="count-label">Unique for every service</span></div>
  {#await passwords}
    <img
      src="assets/loading.svg"
      class="loader"
      alt="Loading passwords..."
      role="status"
      aria-live="polite"
      in:fade={{ duration: fadeDuration }}
    />
  {:then pwds}
    <div class="generated-list" role="list" aria-label="Service passwords">
      {#each pwds as pwd, i}
        <GeneratedPassword {pwd} colorIndex={i} />
      {/each}
    </div>
    {#if pwds.length > 0}
      <div class="customGenerator">
          <div class="custom-heading"><div><p class="eyebrow">ADD ANOTHER</p><h2>Custom service</h2></div><p>Generate a password for any account.</p></div>
          <PasswordForm on:password custom={true} />
        {#if showCustomPasswordOutput}
          {#await customPassword}
            <img
              src="assets/loading.svg"
              class="loader"
              alt="Loading password..."
              role="status"
              aria-live="polite"
              in:fade={{ duration: fadeDuration }}
            />
          {:then pwd}
            <div class="custom-password-output" role="list" aria-label="Custom service password">
              <GeneratedPassword pwd={pwd[0]} />
            </div>
          {:catch error}
            <p role="alert">{error.message}</p>
          {/await}
        {/if}
      </div>
    {/if}
  {:catch error}
    <p role="alert">{error.message}</p>
  {/await}
</section>

<style lang="scss">
  .section-heading { display:flex; align-items:flex-end; justify-content:space-between; gap:18px; margin-bottom:18px; text-align:left; }
  .section-heading .eyebrow, .custom-heading .eyebrow { margin:0 0 6px; color:var(--muted); font-size:10px; font-weight:800; letter-spacing:.13em; }
  .section-heading h2, .custom-heading h2 { margin:0; font-size:25px; letter-spacing:-.04em; }
  .section-heading h2 span { color:var(--theme-primaryColor); }
  .count-label { color:var(--muted); font-size:12px; }
  .generated {
    display: grid;
    width: 100%;
    grid-template-rows: auto 1fr auto;

    .generated-list {
      display: grid;
      grid-gap: 12px;
      margin-bottom: 36px;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
    }

    .loader {
      background-color: var(--theme-primaryColor);
      margin: 1.5em auto;
    }
  }

  .customGenerator {
    padding:24px;
    margin-bottom: 2em;
    border:1px solid var(--line);
    border-radius:20px;
    background:var(--surface);
  }
  .custom-password-output { margin-top: 1em; }
  .custom-heading { display:flex; align-items:flex-end; justify-content:space-between; gap:16px; margin-bottom:16px; text-align:left; }
  .custom-heading > p { margin:0; color:var(--muted); font-size:12px; }
  .customGenerator :global(.generate) { flex-direction:row; align-items:center; max-width:none; }
  .customGenerator :global(.field-label) { display:none; }
  .customGenerator :global(.submit) { flex:0 0 auto; width:auto; margin:0; }

  @media (min-width: 640px) {
    .generated {
      margin: inherit;
      margin-bottom: 2em;

      p {
        margin-top: 1.5em;
      }
    }
  }

  @media (max-width: 640px) {
    .generated {
      margin-bottom: 2em;
    }
    .count-label { display:none; }
    .customGenerator { padding:18px 14px; }
    .custom-heading { display:block; }
    .custom-heading > p { margin-top:5px; }
    .customGenerator :global(.generate) { flex-direction:column; align-items:stretch; }
    .customGenerator :global(.submit) { width:100%; }
  }

  @media (max-width: 280px) {
    .generated-list {
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    }
  }
</style>
