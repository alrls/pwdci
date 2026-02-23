<script lang="ts">
  import { wand2Icon } from '$lib/svg';

  interface Props {
    onClick?: () => void;
    disabled?: boolean;
  }

  let { onClick, disabled = false }: Props = $props();
</script>

<button class="generate-btn" {disabled} on:click={onClick}>
  <div class="icon-wrapper">
    {@html wand2Icon}
  </div>
  Generate password
</button>

<style>
  .generate-btn {
    margin-top: 10px;
    background-color: var(--primary);
    color: var(--primary-foreground);
    height: 52px;
    width: 100%;
    border-radius: 999px;
    font-size: var(--font-size-md);
    font-weight: var(--font-weight-semibold);
    font-family: var(--font-family-body);
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    cursor: pointer;
    transition: opacity 0.2s;
  }

  .generate-btn:hover:not(:disabled) {
    opacity: 0.9;
  }

  .generate-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .icon-wrapper {
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .icon-wrapper :global(svg) {
    font-size: 20px;
    color: currentColor;
  }

</style>

