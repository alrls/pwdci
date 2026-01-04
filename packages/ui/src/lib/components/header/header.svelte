<script lang="ts">
  import Logo from './logo.svelte';
  import VersionSelector from './version-selector.svelte';
  import ThemeSwitch from './theme-switch.svelte';
</script>

<header class="header">
  <div class="header__left">
    <Logo />
    <VersionSelector />
  </div>
  <ThemeSwitch />
</header>

<style>
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1.5rem 1.5rem 0;
  }

  .header__left {
    display: flex;
    align-items: center;
    z-index: 20;
    gap: .5rem;
  }
</style>
