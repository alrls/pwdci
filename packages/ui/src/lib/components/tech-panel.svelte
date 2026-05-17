<script lang="ts">
  import { chevronDownIcon, chevronUpIcon } from '$lib/svg';

  interface Props {
    title?: string;
    subtitle?: string;
    sections?: Array<{
      title: string;
      items: string[];
    }>;
    badges?: string[];
    codeLines?: string[];
  }

  let {
    title = 'How PwdCi builds passwords',
    subtitle = 'A deterministic transform from phrase + descriptor to a high-entropy password.',
    sections = [
      {
        title: 'Input validation',
        items: [
          'Phrase length: 3–40 words, descriptor length: 1–40 characters.',
          'Soft warnings for personal data, names, and direct reuse of existing passwords.',
          'Client-side checks only; inputs never leave the device.',
        ],
      },
      {
        title: 'Derivation pipeline',
        items: [
          'Normalize Unicode, trim whitespace, and collapse repeated spaces.',
          'Combine phrase and descriptor into a single canonical string.',
          'Run through a key-derivation function (e.g. PBKDF2, scrypt, or Argon2).',
          'Map derived bits into a constrained alphabet and target length.',
        ],
      },
      {
        title: 'Security properties',
        items: [
          'Deterministic output: same inputs, same password across devices.',
          'No server storage by design; all computation can stay local.',
          'Configurable length and alphabet enable site-specific policies.',
        ],
      },
    ],
    badges = [
      'Client-side only',
      'Deterministic KDF',
      'Zero knowledge',
      'PWA-ready',
    ],
    codeLines = [
      'password = derive(phrase + "::" + descriptor)',
      'bits = KDF(password, salt = "pwdci")',
      'output = encode(bits).slice(0, length)',
    ],
  }: Props = $props();

  let isExpanded = $state(false);

  function toggle() {
    isExpanded = !isExpanded;
  }
</script>

<aside class="tech-panel">
  <div class="tech-header">
    <div class="tech-title-row">
      <div class="tech-title">{title}</div>
      <button
        class="toggle-btn"
        onclick={toggle}
        title={isExpanded ? 'Collapse' : 'Expand'}
      >
        {#if isExpanded}
          {@html chevronUpIcon}
        {:else}
          {@html chevronDownIcon}
        {/if}
      </button>
    </div>
  </div>

  {#if isExpanded}
    {#if subtitle}
      <div class="tech-subtitle">{subtitle}</div>
    {/if}
    {#each sections as section}
      <div>
        <div class="tech-section-title">{section.title}</div>
        <ul class="tech-list">
          {#each section.items as item}
            <li>{item}</li>
          {/each}
        </ul>
      </div>
    {/each}

    {#if badges.length > 0}
      <div class="tech-badge-row">
        {#each badges as badge}
          <div class="tech-badge">{badge}</div>
        {/each}
      </div>
    {/if}

    {#if codeLines.length > 0}
      <div class="code-block-shell">
        {#each codeLines as line}
          <div class="code-line">{line}</div>
        {/each}
      </div>
    {/if}
  {/if}
</aside>

<style>
  .tech-panel {
    padding: var(--space-2) 0;
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  .tech-header {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
    padding: 0;
  }

  .tech-title-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: var(--space-2);
  }

  .tech-title {
    font-size: var(--font-size-xl);
    font-weight: var(--font-weight-semibold);
    font-family: var(--font-family-body);
    color: var(--foreground);
    flex: 1;
    letter-spacing: -0.02em;
    line-height: 1.3;
  }

  .toggle-btn {
    width: 24px;
    height: 24px;
    border-radius: var(--radius-sm);
    background-color: transparent;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s;
    color: var(--muted-foreground);
    padding: 0;
    flex-shrink: 0;
  }

  .toggle-btn:hover {
    background-color: var(--muted);
    color: var(--foreground);
  }

  .toggle-btn :global(svg) {
    width: 14px;
    height: 14px;
  }

  .tech-subtitle {
    font-size: var(--font-size-base);
    font-family: var(--font-family-body);
    color: var(--muted-foreground);
  }

  .tech-section-title {
    font-size: var(--font-size-base);
    font-weight: var(--font-weight-medium);
    font-family: var(--font-family-body);
    margin-top: var(--space-1);
  }

  .tech-list {
    margin: 0;
    padding-left: var(--space-4);
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
    font-size: var(--font-size-base);
    font-family: var(--font-family-body);
    color: var(--muted-foreground);
  }

  .tech-badge-row {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
    margin-top: var(--space-1);
  }

  .tech-badge {
    padding: var(--space-1) var(--space-2);
    border-radius: var(--radius-xl);
    background-color: var(--muted);
    color: var(--muted-foreground);
    font-size: var(--font-size-xs);
    font-family: var(--font-family-body);
    white-space: nowrap;
  }

  .code-block-shell {
    margin-top: var(--space-2);
    border-radius: var(--radius-md);
    background-color: var(--sidebar);
    padding: var(--space-3);
    font-size: var(--font-size-sm);
    font-family: var(--font-family-body);
    color: var(--sidebar-foreground);
    overflow: hidden;
  }

  .code-line {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-family: 'IBM Plex Mono', 'Courier New', monospace;
  }
</style>
