<script lang="ts">
  interface Props {
    title?: string;
    description?: string;
    actionText?: string;
    onActionClick?: () => void;
    compact?: boolean;
  }

  let {
    title = 'Add this app on your phone',
    description = 'Install PwdCi as a PWA to get one-tap access from your home screen.',
    actionText = 'Show how',
    onActionClick,
    compact = false
  }: Props = $props();
</script>

<div class="pwa-banner">
  <div class="pwa-text">
    <div class="pwa-title">{title}</div>
    {#if !compact}
      <div class="pwa-description">{description}</div>
    {/if}
  </div>
  {#if onActionClick && actionText}
    <div
      class="pwa-action"
      role="button"
      tabindex="0"
      on:click={onActionClick}
      on:keydown={(e) => e.key === 'Enter' && onActionClick?.()}
    >
      {actionText}
    </div>
  {/if}
</div>

<style>
  .pwa-banner {
    margin-top: 4px;
    padding: 8px 10px;
    border-radius: var(--radius-lg);
    background-color: var(--warning);
    color: var(--warning-foreground);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }

  .pwa-text {
    display: flex;
    flex-direction: column;
    gap: 2px;
    font-size: var(--font-size-sm);
    font-family: var(--font-family-body);
  }

  .pwa-title {
    font-weight: var(--font-weight-medium);
  }

  .pwa-description {
    font-size: var(--font-size-xs);
  }

  .pwa-action {
    font-size: var(--font-size-xs);
    font-weight: var(--font-weight-medium);
    font-family: var(--font-family-body);
    white-space: nowrap;
    cursor: pointer;
    transition: opacity 0.2s;
  }

  .pwa-action:hover {
    opacity: 0.8;
  }
</style>

