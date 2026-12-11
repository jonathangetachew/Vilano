<script>
  import ThemeProvider from './utils/ThemeProvider.svelte';
  import Home from './pages/Home.svelte';
  import Header from './components/Header.svelte';

  export let name;
  export let apiUrl;
  export let errorMessage;
  export let passwords;
</script>

<ThemeProvider>
  <Header {name} />
  <main id="main-content">
    <Home {apiUrl} {passwords} {errorMessage} />
  </main>
</ThemeProvider>

<style>
  :global(html) {
    background-color: var(--theme-background);
    color: var(--theme-textColor);
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-weight: 400;
    margin: 0;
    padding: 0;
    width: 100%;
    min-height: 100%;
    overflow-x: hidden;
  }

  :global(body) {
    margin: 0;
    padding: 0;
    min-height: 100vh;
    min-height: 100dvh;
  }

  :global(main) {
    min-height: calc(100vh - 80px);
    min-height: calc(100dvh - 80px);
  }
</style>
