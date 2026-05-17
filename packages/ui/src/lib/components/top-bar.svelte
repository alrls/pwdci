<script lang="ts">
  import { starIcon, sunMoonIcon } from '$lib/svg';

  interface Props {
    showThemeToggle?: boolean;
    themeLabel?: string;
    onThemeToggle?: () => void;
    onDocsClick?: () => void;
  }

  let {
    showThemeToggle = true,
    themeLabel = 'Light / Dark',
    onThemeToggle,
    onDocsClick,
  }: Props = $props();
</script>

<header class="top-bar">
  <div class="top-bar-left">
    <div class="app-logo-mark">
      <div class="app-logo-icon-wrapper">
        {@html starIcon}
      </div>
    </div>
    <div class="app-title-group">
      <div class="app-title">PwdCi</div>
      <div class="app-subtitle">Phrase-based password generator</div>
    </div>
  </div>
  <div class="top-bar-right">
    <slot name="pwa" />
    {#if showThemeToggle}
      <div
        class="theme-toggle"
        role="button"
        tabindex="0"
        on:click={onThemeToggle}
        on:keydown={(e) => e.key === 'Enter' && onThemeToggle?.()}
      >
        <div class="theme-icon">
          {@html sunMoonIcon}
        </div>
        {themeLabel}
      </div>
    {/if}
    {#if onDocsClick}
      <div
        class="top-link"
        role="button"
        tabindex="0"
        on:click={onDocsClick}
        on:keydown={(e) => e.key === 'Enter' && onDocsClick?.()}
      >
        Docs
      </div>
    {/if}
  </div>
</header>

<style>
  .top-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 0 var(--space-3);
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
    flex-wrap: wrap;
    gap: var(--space-2);
  }

  .top-bar-left {
    display: flex;
    align-items: center;
    gap: var(--space-3);
  }

  .app-logo-mark {
    width: 32px;
    height: 32px;
    border-radius: 999px;
    background-color: var(--primary);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--primary-foreground);
  }

  .app-logo-icon-wrapper {
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .app-logo-icon-wrapper :global(svg) {
    font-size: 18px;
    color: currentColor;
  }

  .app-title-group {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
  }

  .app-title {
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-semibold);
    font-family: var(--font-family-body);
  }

  .app-subtitle {
    font-size: var(--font-size-sm);
    color: var(--muted-foreground);
    font-family: var(--font-family-body);
  }

  .top-bar-right {
    display: flex;
    align-items: center;
    gap: var(--space-3);
  }

  @media (max-width: 1023px) {
    .top-bar {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
    }

    .top-bar-right {
      flex-direction: column;
      align-items: flex-end;
      gap: var(--space-2);
    }

    .theme-toggle {
      width: auto;
      min-width: fit-content;
    }

    .top-link {
      width: auto;
      display: inline;
    }
  }

  .theme-toggle {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    padding: var(--space-1) var(--space-3);
    border-radius: var(--radius-xl);
    background-color: var(--muted);
    color: var(--muted-foreground);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
    font-family: var(--font-family-body);
    cursor: pointer;
    white-space: nowrap;
    border: none;
    transition: opacity 0.2s;
  }

  .theme-toggle:hover {
    opacity: 0.8;
  }

  .theme-icon {
    width: 18px;
    height: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .theme-icon :global(svg) {
    font-size: 16px;
    color: currentColor;
  }

  .top-link {
    font-size: var(--font-size-sm);
    font-family: var(--font-family-body);
    color: var(--muted-foreground);
    cursor: pointer;
    white-space: nowrap;
    transition: opacity 0.2s;
    text-decoration: none;
  }

  .top-link:hover {
    opacity: 0.8;
  }
</style>
