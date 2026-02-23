<script lang="ts">
  import { copyIcon, checkIcon, eyeIcon, eyeOffIcon } from '$lib/svg';

  interface Props {
    password?: string;
    strength?: 'weak' | 'medium' | 'strong';
    length?: number;
    features?: string;
    loadingProgress?: number;
    variant?: 'desktop' | 'mobile';
    onCopy?: () => void;
  }

  let {
    password = 'mMlp!24_INST',
    strength = 'strong',
    length = 12,
    features = 'Symbols, numbers, case mix',
    loadingProgress = 64,
    variant = 'desktop',
    onCopy
  }: Props = $props();

  let copied = $state(false);
  let copyTimeout: ReturnType<typeof setTimeout> | null = null;
  let hidePassword = $state(true); // Enabled by default

  const strengthColor = $derived(strength === 'strong' ? '#22c55e' : strength === 'medium' ? '#f59e0b' : '#ef4444');
  const displayedPassword = $derived(hidePassword ? '*'.repeat(length || 12) : password);

  async function handleCopy() {
    if (!password) return;
    try {
      await navigator.clipboard.writeText(password);
      copied = true;
      onCopy?.();
      if (copyTimeout) clearTimeout(copyTimeout);
      copyTimeout = setTimeout(() => {
        copied = false;
      }, 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  }
</script>

<div class="preview-card {variant}">
  <div class="preview-top-row">
    <div>Preview</div>
    <button
      class="hide-password-btn"
      onclick={() => {
        hidePassword = !hidePassword;
      }}
      title={hidePassword ? 'Show password' : 'Hide password'}
    >
      {#if hidePassword}
        {@html eyeIcon}
      {:else}
        {@html eyeOffIcon}
      {/if}
    </button>
  </div>
  <div class="preview-password">
    {displayedPassword}
  </div>
  <div class="preview-meta-row">
    <span>Length: {length}</span>
    <span>{features}</span>
  </div>
  <div class="loading-bar-shell">
    <div class="loading-bar-fill" style="width: {loadingProgress}%"></div>
  </div>
</div>

<style>
  .preview-card {
    padding: 12px 14px;
    border-radius: 16px;
    background: linear-gradient(135deg, var(--primary), var(--accent));
    color: var(--primary-foreground);
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .preview-card.mobile {
    padding: 10px 12px;
    border-radius: 14px;
    gap: 4px;
  }

  .preview-top-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: var(--font-size-base);
    font-weight: var(--font-weight-medium);
    font-family: var(--font-family-body);
  }

  .hide-password-btn {
    background: none;
    border: none;
    padding: 4px;
    border-radius: var(--radius-sm);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--primary-foreground);
    opacity: 0.9;
    transition: opacity 0.2s, background-color 0.2s;
  }

  .hide-password-btn:hover {
    opacity: 1;
    background-color: rgba(255, 255, 255, 0.1);
  }

  .hide-password-btn :global(svg) {
    width: 18px;
    height: 18px;
    color: currentColor;
  }

  .preview-password {
    font-size: var(--font-size-xl);
    font-weight: var(--font-weight-semibold);
    letter-spacing: 0.04em;
    word-break: break-all;
    font-family: 'IBM Plex Mono', 'Courier New', monospace;
    user-select: none;
  }

  .preview-meta-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: var(--font-size-xs);
    font-family: var(--font-family-body);
    opacity: 0.9;
  }


  .loading-bar-shell {
    margin-top: 10px;
    width: 100%;
    height: 4px;
    border-radius: 999px;
    background-color: rgba(255, 255, 255, 0.25);
    overflow: hidden;
  }

  .loading-bar-fill {
    height: 100%;
    background: linear-gradient(to right, #ffffff, rgba(255, 255, 255, 0.4));
    transition: width 0.3s ease;
  }

</style>

