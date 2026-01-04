<script lang="ts">
  import { setState } from "$lib/state.svelte";

  const versions = ['v0', 'v1'];

  function handleChange(e: any) {
    setState({
      version: e.target.value === 'v0' ? 0 : 1,
    });
  }

</script>

<div class="version-dropdown">
  <select
    class="version-select"
    onchange={handleChange}
    aria-label="Choose version"
  >
    {#each versions as version}
      <option value={version}>{version}</option>
    {/each}
  </select>
</div>

<style>
  .version-dropdown {
    display: flex;
    align-items: center;
    font-size: 1.2rem;
    color: var(--placeholder-color);
    gap: .4rem;
  }

  .version-select {
    padding: 0.25rem 0.5rem;
    font-size: 0.85rem;
    border-radius: 0.5rem;
    border: 1px solid var(--placeholder-color);
    background: var(--input-background);
    color: var(--input-text);
    outline: none;
    cursor: pointer;
    appearance: none;
  }

  .version-select:focus {
    border-color: var(--input-text);
  }
</style>
