<script>
  export let pwd;
  export let colorIndex = 1;

  let copyMessage = '';

  async function copyPassword() {
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) {
        throw new Error('Clipboard access is unavailable.');
      }
      await navigator.clipboard.writeText(pwd.password);
      copyMessage = 'Password copied';
    } catch (error) {
      copyMessage = 'Unable to copy password';
    }
  }

  const colors = [
    'cyan',
    'red',
    'blue',
    'orange',
    'cyan',
    'red',
    'blue',
    'orange',
    'cyan',
    'red',
    'blue',
    'orange',
  ];
</script>

<article class={'box ' + colors[colorIndex]} role="listitem">
  <h2>{pwd.service}</h2>
  <p><output>{pwd.password}</output></p>
  <button
    class="clipboard"
    type="button"
    aria-label={'Copy password for ' + pwd.service}
    title="Copy password"
    on:click={copyPassword}
  >
    <img src="assets/copy.svg" alt="" />
  </button>
  <span class="copy-status" role="status" aria-live="polite">{copyMessage}</span>
</article>

<style lang="scss">
  .box {
    border-radius: 5px;
    box-shadow: 0px 20px 30px -20px hsl(240, 6%, 7%);
    padding: 20px;
    margin: 0 auto;
    width: 260px;

    h2 {
      color: var(--theme-textColor);
      font-weight: 700;
    }

    p {
      display: inline-block;
      color: var(--theme-textColor);
    }
  }

  .clipboard {
    cursor: pointer;
    display: inline-block;
    margin-left: 10px;
    width: 30px;
    margin-top: 5px;
    padding: 6px 7px 2px;
    font-weight: 300;
    border: 1px solid hsl(229, 6%, 80%);
    border-radius: 5px;
    background: transparent;
    color: inherit;

    &:focus-visible {
      outline: 3px solid var(--theme-primaryColor);
      outline-offset: 3px;
    }

    &:hover {
      background-color: var(--theme-backgroundHover);
      transition: all 400ms ease-in;
    }

    img {
      max-width: 18px;
      margin-bottom: -2px;
    }
  }

  .copy-status {
    display: block;
    min-height: 1.25em;
    font-size: 0.8em;
  }

  .cyan {
    border-top: 3px solid hsl(180, 62%, 55%);
  }

  .red {
    border-top: 3px solid hsl(0, 78%, 62%);
  }

  .blue {
    border-top: 3px solid hsl(212, 86%, 64%);
  }

  .orange {
    border-top: 3px solid hsl(34, 97%, 64%);
  }

  @media (max-width: 280px) {
    .box {
      width: 200px;
      padding: 10px;
    }
  }
</style>
