<script lang="ts">
  interface ValidationItem {
    icon?: string;
    text: string;
    iconColor?: string;
  }

  interface Props {
    label: string;
    value: string;
    placeholder?: string;
    counter?: string;
    helperText?: string;
    rangeText?: string;
    errorText?: string;
    icon: string;
    focused?: boolean;
    error?: boolean;
    valid?: boolean;
    suggestions?: string[];
    validations?: ValidationItem[];
    variant?: 'desktop' | 'mobile';
    onSuggestionClick?: (suggestion: string) => void;
    onInput?: (value: string) => void;
    onFocus?: () => void;
    onBlur?: () => void;
  }

  let {
    label,
    value,
    placeholder,
    counter,
    helperText,
    rangeText,
    errorText,
    icon,
    focused = false,
    error = false,
    valid = false,
    suggestions = [],
    validations = [],
    variant = 'desktop',
    onSuggestionClick,
    onInput,
    onFocus,
    onBlur,
  }: Props = $props();

  let isFocused = $state(focused);
</script>

<div class="input-card {variant}">
  <div class="input-header-row">
    <div class="input-label">{label}</div>
    {#if counter}
      <div class="counter-pill">{counter}</div>
    {/if}
  </div>
  <div
    class="input-shell {error ? 'error' : ''} {isFocused
      ? 'focused'
      : ''} {valid ? 'valid' : ''}"
  >
    <div class="input-prefix-icon">
      {@html icon}
    </div>
    <div class="input-content">
      <input
        type="text"
        class="input-field"
        {value}
        {placeholder}
        on:input={(e) => {
          onInput?.(e.currentTarget.value);
        }}
        on:focus={() => {
          isFocused = true;
          onFocus?.();
        }}
        on:blur={() => {
          isFocused = false;
          onBlur?.();
        }}
      />
      {#if helperText || rangeText}
        <div class="input-helper-row">
          {#if helperText}
            <div class="helper-text">{helperText}</div>
          {/if}
          {#if rangeText}
            <div class="range-text">{rangeText}</div>
          {/if}
        </div>
      {/if}
    </div>
  </div>
  {#if validations.length > 0}
    <div class="validation-row">
      {#each validations as validation}
        <div class="validation-item">
          {#if validation.icon}
            <div
              class="validation-icon"
              style="color: {validation.iconColor || 'var(--primary)'}"
            >
              {@html validation.icon}
            </div>
          {/if}
          <span>{validation.text}</span>
        </div>
      {/each}
    </div>
  {/if}
  {#if errorText}
    <div class="error-text">{errorText}</div>
  {/if}
  {#if suggestions.length > 0}
    <div class="chip-row">
      {#each suggestions as suggestion}
        <div
          class="suggestion-chip"
          role="button"
          tabindex="0"
          on:click={() => onSuggestionClick?.(suggestion)}
          on:keydown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSuggestionClick?.(suggestion);
            }
          }}
        >
          {suggestion}
        </div>
      {/each}
    </div>
  {/if}
</div>

<style>
  .input-card {
    background-color: var(--background);
    border-radius: var(--radius-lg);
    border: 1px solid var(--border);
    padding: var(--space-3);
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }

  .input-card.mobile {
    background-color: var(--card);
  }

  .input-header-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: var(--space-2);
  }

  .input-label {
    font-size: var(--font-size-base);
    font-weight: var(--font-weight-medium);
    font-family: var(--font-family-body);
  }

  .counter-pill {
    padding: var(--space-1) var(--space-2);
    border-radius: var(--radius-xl);
    background-color: var(--muted);
    color: var(--muted-foreground);
    font-size: var(--font-size-xs);
    font-family: var(--font-family-body);
    white-space: nowrap;
  }

  .input-shell {
    border-radius: var(--radius-md);
    background-color: var(--input);
    padding: var(--space-2) var(--space-3);
    display: flex;
    align-items: flex-start;
    gap: var(--space-2);
    border: 1px solid transparent;
  }

  .input-shell.error {
    border-color: var(--input-error-border);
    background-color: var(--input-error-bg);
  }

  .input-shell.focused {
    border-color: var(--primary);
    box-shadow: 0 0 0 1px var(--primary);
  }

  .input-shell.valid {
    border-color: var(--primary);
  }

  .input-prefix-icon {
    width: 18px;
    height: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--muted-foreground);
    flex-shrink: 0;
  }

  .input-prefix-icon :global(svg) {
    font-size: 18px;
    color: var(--muted-foreground);
  }

  .input-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
  }

  .input-field {
    font-size: var(--font-size-base);
    font-family: var(--font-family-body);
    color: var(--foreground);
    background: transparent;
    border: none;
    outline: none;
    width: 100%;
    padding: 0;
    margin: 0;
  }

  .input-field::placeholder {
    color: var(--muted-foreground);
  }

  .input-helper-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: var(--space-2);
    margin-top: var(--space-1);
  }

  .helper-text {
    font-size: var(--font-size-xs);
    font-family: var(--font-family-body);
    color: var(--muted-foreground);
  }

  .range-text {
    font-size: var(--font-size-xs);
    font-family: var(--font-family-body);
    color: var(--muted-foreground);
    white-space: nowrap;
  }

  .validation-row {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
    font-size: var(--font-size-xs);
    font-family: var(--font-family-body);
    color: var(--muted-foreground);
  }

  .validation-item {
    display: flex;
    align-items: center;
    gap: var(--space-2);
  }

  .validation-icon {
    width: 14px;
    height: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .validation-icon :global(svg) {
    font-size: 14px;
  }

  .error-text {
    margin-top: var(--space-1);
    font-size: var(--font-size-xs);
    font-family: var(--font-family-body);
    color: var(--destructive-foreground);
  }

  .chip-row {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
    margin-top: var(--space-1);
  }

  .suggestion-chip {
    padding: var(--space-1) var(--space-2);
    border-radius: var(--radius-xl);
    background-color: var(--secondary);
    color: var(--secondary-foreground);
    font-size: var(--font-size-xs);
    font-weight: var(--font-weight-medium);
    font-family: var(--font-family-body);
    white-space: nowrap;
    cursor: pointer;
    user-select: none;
    transition: opacity 0.2s;
  }

  .suggestion-chip:hover {
    opacity: 0.8;
  }

  .suggestion-chip:focus {
    outline: 2px solid var(--primary);
    outline-offset: 2px;
  }
</style>
