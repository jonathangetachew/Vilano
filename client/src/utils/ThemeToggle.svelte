<script>
  import { getContext } from 'svelte';

  const { mode, setMode } = getContext('theme');

  function selectMode(event) {
    setMode(event.currentTarget.value);
  }
</script>

<label class="theme-control">
  <span class="visually-hidden">Color theme</span>
  <select aria-label="Color theme" value={$mode} on:change={selectMode}>
    <option value="system">System</option>
    <option value="light">Light</option>
    <option value="dark">Dark</option>
  </select>
</label>

<style>
  .theme-control { display:inline-flex; align-items:center; }
  .visually-hidden { position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip:rect(0,0,0,0); white-space:nowrap; border:0; }
  select { min-width:104px; min-height:40px; padding:0 10px; border:1px solid var(--line); border-radius:12px; background:var(--surface-raised); color:var(--theme-textColor); font:inherit; font-size:13px; font-weight:650; cursor:pointer; }
  select:focus-visible { outline:3px solid var(--theme-secondaryColor); outline-offset:3px; }
</style>
