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
          'Client-side checks only; inputs never leave the device.'
        ]
      },
      {
        title: 'Derivation pipeline',
        items: [
          'Normalize Unicode, trim whitespace, and collapse repeated spaces.',
          'Combine phrase and descriptor into a single canonical string.',
          'Run through a key-derivation function (e.g. PBKDF2, scrypt, or Argon2).',
          'Map derived bits into a constrained alphabet and target length.'
        ]
      },
      {
        title: 'Security properties',
        items: [
          'Deterministic output: same inputs, same password across devices.',
          'No server storage by design; all computation can stay local.',
          'Configurable length and alphabet enable site-specific policies.'
        ]
      }
    ],
    badges = ['Client-side only', 'Deterministic KDF', 'Zero knowledge', 'PWA-ready'],
    codeLines = [
      'password = derive(phrase + "::" + descriptor)',
      'bits = KDF(password, salt = "pwdci")',
      'output = encode(bits).slice(0, length)'
    ]
  }: Props = $props();

  let isExpanded = $state(true);

  function toggle() {
    isExpanded = !isExpanded;
  }
</script>

<aside class="tech-panel">
  <div class="tech-header">
    <div class="tech-title-row">
      <div class="tech-title">{title}</div>
      <button class="toggle-btn" onclick={toggle} title={isExpanded ? 'Collapse' : 'Expand'}>
        {#if isExpanded}
          {@html chevronUpIcon}
        {:else}
          {@html chevronDownIcon}
        {/if}
      </button>
    </div>
    {#if subtitle}
      <div class="tech-subtitle">{subtitle}</div>
    {/if}
  </div>

  {#if isExpanded}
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
    background-color: var(--card);
    border-radius: var(--radius-lg);
    border: 1px solid var(--border);
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  .tech-header {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .tech-title-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
  }

  .tech-title {
    font-size: var(--font-size-xl);
    font-weight: var(--font-weight-semibold);
    font-family: var(--font-family-body);
    flex: 1;
  }

  .toggle-btn {
    width: 28px;
    height: 28px;
    border-radius: var(--radius-md);
    background-color: transparent;
    border: 1px solid var(--border);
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
    border-color: var(--border);
  }

  .toggle-btn :global(svg) {
    width: 16px;
    height: 16px;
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
    margin-top: 4px;
  }

  .tech-list {
    margin: 0;
    padding-left: 16px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: var(--font-size-base);
    font-family: var(--font-family-body);
    color: var(--muted-foreground);
  }

  .tech-badge-row {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 4px;
  }

  .tech-badge {
    padding: 4px 8px;
    border-radius: var(--radius-xl);
    background-color: var(--muted);
    color: var(--muted-foreground);
    font-size: var(--font-size-xs);
    font-family: var(--font-family-body);
    white-space: nowrap;
  }

  .code-block-shell {
    margin-top: 6px;
    border-radius: var(--radius-md);
    background-color: var(--sidebar);
    padding: 10px 12px;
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

