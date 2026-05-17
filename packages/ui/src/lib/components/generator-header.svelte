<script lang="ts">
  interface Props {
    title?: string;
    description?: string;
    badgeText?: string;
  }

  let {
    title = 'Generate from a phrase',
    description = 'Type a sentence you can remember and a short descriptor like a service name. PwdCi turns it into a strong password.',
    badgeText = 'Phrase + descriptor',
  }: Props = $props();
</script>

<div class="generator-header">
  <div class="generator-title-row">
    <div class="generator-heading">{title}</div>
    {#if badgeText}
      <div class="generator-badge">{badgeText}</div>
    {/if}
  </div>
  {#if description}
    <div class="generator-description">{description}</div>
  {/if}
</div>

<style>
  .generator-header {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }

  .generator-title-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: var(--space-3);
  }

  .generator-heading {
    font-size: var(--font-size-xl);
    font-weight: var(--font-weight-semibold);
    font-family: var(--font-family-body);
  }

  .generator-badge {
    padding: var(--space-1) var(--space-2);
    border-radius: var(--radius-xl);
    background-color: var(--secondary);
    color: var(--secondary-foreground);
    font-size: var(--font-size-xs);
    font-weight: var(--font-weight-medium);
    font-family: var(--font-family-body);
    white-space: nowrap;
  }

  .generator-description {
    font-size: var(--font-size-base);
    font-family: var(--font-family-body);
    color: var(--muted-foreground);
  }
</style>
