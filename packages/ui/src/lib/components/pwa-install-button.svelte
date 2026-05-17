<script lang="ts">
  interface Props {
    onInstall?: () => void;
  }

  let { onInstall }: Props = $props();
</script>

<button
  class="pwa-install-btn"
  on:click={onInstall}
  title="Install PwdCi as an app"
>
  <span class="pwa-icon">📱</span>
  <span class="pwa-text">Install as App</span>
</button>

<style>
  .pwa-install-btn {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    padding: var(--space-1) var(--space-3);
    border-radius: var(--radius-xl);
    background-color: var(--muted);
    color: var(--muted-foreground);
    border: none;
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
    font-family: var(--font-family-body);
    cursor: pointer;
    transition: opacity 0.2s;
    white-space: nowrap;
  }

  .pwa-install-btn:hover {
    opacity: 0.8;
  }

  .pwa-icon {
    font-size: 16px;
    line-height: 1;
  }

  .pwa-text {
    font-size: var(--font-size-sm);
  }
</style>
