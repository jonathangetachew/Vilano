<script>
  import { createEventDispatcher } from 'svelte';
  export let custom = false;
  export let password = '';

  let inputType = 'password';
  let showPassword = false;
  let passwordInput;

  const dispatch = createEventDispatcher();

  function generatePassword() {
    dispatch('password', {
      text: password,
      custom,
    });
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
    <input
      use:inputTypeAction
      bind:this={passwordInput}
      placeholder={custom ? 'Enter Custom Service' : 'Enter Main Password'}
      aria-label={custom ? 'Service name' : 'Main password'}
      bind:value={password}
      autocomplete="off"
      required
    />
    {#if !custom}
      <button
        class="inputToggle"
        type="button"
        aria-label={showPassword ? 'Hide password' : 'Show password'}
        aria-pressed={showPassword}
        on:click={toggleInputType}
      >
        <img src={showPassword ? 'assets/hide.png' : 'assets/show.png'} alt="" />
      </button>
    {/if}
    <button type="submit">
      <span>Generate</span>
    </button>
  </form>
</div>

<style lang="scss">
  .generate-box {
    background: var(--theme-background);
    padding: 2em 0;
    text-align: center;
    width: 100%;

    .inputToggle {
      cursor: pointer;
      width: 40px;
      height: 40px;
      margin-bottom: -8px;
      margin-left: -50px;
      padding: 5px;
      border: 0;
      background: transparent;

      &:focus-visible {
        outline: 3px solid var(--theme-secondaryColor);
        outline-offset: 2px;
      }

      img {
        width: 30px;
        height: 30px;
      }
    }

    .generate {
      width: 100%;
      max-width: 600px;
      margin: 0 auto;
      align-items: center;

      input {
        width: 80%;
        background: transparent;
        border: 0;
        border-bottom: 2px solid var(--theme-secondaryColor);
        padding: 1em 0 0.8em;
        text-align: center;
        font-size: 18px;
        font-family: inherit;
        font-weight: 300;
        line-height: 1.5;
        color: var(--theme-secondaryColor);
        outline: none;
        &:focus-visible {
          outline: 2px solid var(--theme-primaryColor);
          outline-offset: 4px;
        }
        &::placeholder {
          color: hsla(var(--theme-secondaryColor), 0%, 100%, 0.5);
          overflow: visible;
        }
      }

      button[type='submit'] {
        all: unset;
        margin-top: 2.4em;
        background: transparent;
        border: 2px solid var(--theme-primaryColor);
        padding: 1em 4em;
        border-radius: 50px;
        cursor: pointer;
        &:focus-visible {
          outline: 3px solid var(--theme-secondaryColor);
          outline-offset: 4px;
        }
        display: inline-block;
        font-weight: 600;
        position: relative;
        transition: all 300ms ease;

        span {
          display: inline-block;
          color: var(--theme-primaryColor);
          transition: all 300ms ease;
        }

        &:before,
        &:after {
          content: '';
          display: block;
          position: absolute;
          transition: all 300ms ease;
          opacity: 0;
        }

        &:before {
          height: 7px;
          width: 7px;
          color: var(--theme-primaryColor);
          background: transparent;
          border-right: 2px solid;
          border-top: 2px solid;
          right: 25px;
          top: 20px;
          transform: rotate(45deg);
        }

        &:after {
          background: var(--theme-primaryColor);
          height: 2px;
          width: 50px;
          left: 0;
          top: 1.49em;
        }

        &:hover {
          span {
            transform: translateX(-10px);
          }

          &:before {
            opacity: 1;
          }

          &:after {
            width: 14px;
            opacity: 1;
            transform: translateX(160px);
          }
        }
      }
    }
  }

  @media (max-width: 280px) {
    input {
      &::placeholder {
        font-size: 14px;
      }
    }
  }
</style>
