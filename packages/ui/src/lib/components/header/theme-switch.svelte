<script lang="ts">
  import { getState, setState } from "$lib/state.svelte";
  import { ThemeName } from "$lib/types/theme";

  const state = getState();

  function toggleTheme() {
    const theme = state.theme === ThemeName.DARK ? ThemeName.LIGHT : ThemeName.DARK;
    setState({ theme });
  }
</script>

<button
  class="theme-switch {state.theme}"
  aria-label="Toggle color theme"
  onclick={toggleTheme}
  title="Switch theme"
>
  <span class="theme-slider__track">
    <span class="theme-slider__moon" aria-hidden="true">🌙</span>
    <span class="theme-slider__sun" aria-hidden="true">☀️</span>
    <span class="theme-slider__thumb"></span>
  </span>
</button>

<style>
  .theme-switch {
    display: flex;
    align-items: center;
    cursor: pointer;
    background: none;
    border: none;
    outline: none;
    padding: 0;
  }

  .theme-slider__track {
    position: relative;
    width: 2.95rem; /* 42px */
    height: 1.5rem; /* 24px */
    background: var(--input-background);
    border-radius: 999px;
    border: 0.069rem solid var(--placeholder-color); /* 1.1px */
    display: flex;
    align-items: center;
    transition: background 0.25s;
  }

  .theme-slider__thumb {
    position: absolute;
    top: 0.125rem; /* 2px */
    left: 0.125rem; /* 2px */
    width: 1.25rem; /* 20px */
    height: 1.25rem; /* 20px */
    background: var(--button-background);
    border-radius: 50%;
    box-shadow: 0 0.093rem 0.5rem #0002; /* 1.5px 8px */
    transition:
      transform 0.26s cubic-bezier(0.5, 1.8, 0.5, 1),
      background 0.18s;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ffb300;
    font-size: 1rem;
  }

  .theme-switch.light .theme-slider__thumb {
    transform: translateX(1.4rem);
    color: #f9d06a;
    background: #f6f7fa;
  }

  .theme-slider__track .theme-slider__moon,
  .theme-slider__track .theme-slider__sun {
    font-size: 0.93rem;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    pointer-events: none;
    opacity: 0.7;
  }

  .theme-slider__track .theme-slider__moon {
    left: 0.375rem; /* 6px */
  }

  .theme-slider__track .theme-slider__sun {
    right: 0.375rem; /* 6px */
  }
</style>
