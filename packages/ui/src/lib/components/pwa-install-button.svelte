<script lang="ts">
  interface Props {
    onInstall?: () => void;
  }

  let { onInstall }: Props = $props();
</script>

<button class="pwa-install-btn" on:click={onInstall} title="Install PwdCi as an app">
  <span class="pwa-icon">📱</span>
  <span class="pwa-text">Install as App</span>
</button>

<style>
  .pwa-install-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 12px;
    border-radius: var(--radius-lg);
    background-color: var(--muted);
    color: var(--muted-foreground);
    border: 1px solid var(--border);
    font-size: var(--font-size-xs);
    font-weight: var(--font-weight-medium);
    font-family: var(--font-family-body);
    cursor: pointer;
    transition: all 0.2s;
    white-space: nowrap;
  }

  .pwa-install-btn:hover {
    background-color: var(--secondary);
    color: var(--secondary-foreground);
    border-color: var(--primary);
  }

  .pwa-icon {
    font-size: 14px;
  }

  .pwa-text {
    font-size: var(--font-size-xs);
  }
</style>

