<script lang="ts">
  import { copyIcon, checkIcon, eyeIcon, eyeOffIcon } from '$lib/svg';

  interface Props {
    password?: string;
    strength?: 'weak' | 'medium' | 'strong';
    length?: number;
    features?: string;
    loadingProgress?: number;
    variant?: 'desktop' | 'mobile';
    disabled?: boolean;
    onCopy?: () => void;
  }

  let {
    password = '',
    strength = 'strong',
    length = 16,
    features = 'Symbols, numbers, case mix',
    loadingProgress = 64,
    variant = 'desktop',
    disabled = false,
    onCopy,
  }: Props = $props();

  let copied = $state(false);
  let copyTimeout: ReturnType<typeof setTimeout> | null = null;
  let hidePassword = $state(true); // Enabled by default

  const strengthColor = $derived(
    strength === 'strong'
      ? '#22c55e'
      : strength === 'medium'
        ? '#f59e0b'
        : '#ef4444',
  );
  const displayedPassword = $derived(
    disabled
      ? 'Enter phrase and descriptor'
      : hidePassword
        ? '*'.repeat(length || 12)
        : password,
  );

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

<div class="preview-card {variant} {disabled ? 'disabled' : ''}">
  <div class="preview-top-row">
    <div>Preview</div>
    <button
      class="hide-password-btn"
      disabled={disabled}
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
    padding: var(--space-3) var(--space-4);
    border-radius: var(--radius-xl);
    background: linear-gradient(135deg, var(--primary), var(--accent));
    color: var(--primary-foreground);
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }

  .preview-card.mobile {
    padding: var(--space-3);
    border-radius: var(--radius-lg);
    gap: var(--space-1);
  }

  .preview-card.disabled {
    opacity: 0.7;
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
    padding: var(--space-1);
    border-radius: var(--radius-sm);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--primary-foreground);
    opacity: 0.9;
    transition:
      opacity 0.2s,
      background-color 0.2s;
  }

  .hide-password-btn:hover {
    opacity: 1;
    background-color: rgba(255, 255, 255, 0.1);
  }

  .hide-password-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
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
    user-select: text;
    cursor: text;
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
    margin-top: var(--space-3);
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
