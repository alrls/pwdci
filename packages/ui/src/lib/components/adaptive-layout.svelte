<script lang="ts">
  import QRCode from 'qrcode';
  import GeneratorHeader from './generator-header.svelte';
  import InputField from './input-field.svelte';
  import PreviewCard from './preview-card.svelte';
  import SecurityScore from './security-score.svelte';
  import TechPanel from './tech-panel.svelte';
  import {
    messageCircleIcon,
    atSignIcon,
    copyIcon,
    checkIcon,
    qrCodeIcon,
  } from '$lib/svg';
  import { checkCircle2Icon, infoIcon, sparklesIcon } from '$lib/svg';

  interface Props {
    phrase?: string;
    descriptor?: string;
    generatedPassword?: string;
    passwordLength?: number;
    useSpecialSymbols?: boolean;
    randomizePasswordLength?: boolean;
    onGenerate?: () => void;
    onSuggestionClick?: (
      field: 'phrase' | 'descriptor',
      suggestion: string,
    ) => void;
    onPasswordLengthChange?: (length: number) => void;
    onSpecialSymbolsChange?: (use: boolean) => void;
    onRandomizePasswordLengthChange?: (value: boolean) => void;
    onPhraseChange?: (phrase: string) => void;
    onDescriptorChange?: (descriptor: string) => void;
    onCopy?: () => void;
    onGenerateQR?: () => void;
  }

  let {
    phrase = '',
    descriptor = '',
    generatedPassword = '',
    passwordLength = 16,
    useSpecialSymbols = true,
    randomizePasswordLength = true,
    onGenerate,
    onSuggestionClick,
    onPasswordLengthChange,
    onSpecialSymbolsChange,
    onRandomizePasswordLengthChange,
    onPhraseChange,
    onDescriptorChange,
    onCopy,
    onGenerateQR,
  }: Props = $props();

  let copied = $state(false);
  let copyTimeout: ReturnType<typeof setTimeout> | null = null;
  let showQRCode = $state(false);
  let qrCodeDataUrl = $state<string | null>(null);
  let phraseBlurred = $state(false);
  let descriptorBlurred = $state(false);

  const hasInputText = $derived(
    phrase.trim().length > 0 && descriptor.trim().length > 0,
  );

  async function handleCopyPassword() {
    if (!hasInputText || !generatedPassword) return;
    try {
      await navigator.clipboard.writeText(generatedPassword);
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

  async function handleGenerateQR() {
    if (!hasInputText) return;

    if (showQRCode) {
      showQRCode = false;
      qrCodeDataUrl = null;
      return;
    }

    if (!generatedPassword) return;

    try {
      const qrCode = await generateQRCode(generatedPassword);
      qrCodeDataUrl = qrCode;
      showQRCode = true;
      onGenerateQR?.();
    } catch (err) {
      console.error('Failed to generate QR code:', err);
    }
  }

  async function generateQRCode(text: string): Promise<string> {
    return QRCode.toDataURL(text, {
      width: 200,
      margin: 1,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#000000',
        light: '#ffffff',
      },
    });
  }

  function validatePhrase(value: string): { valid: boolean; error?: string } {
    const words = value
      .trim()
      .split(/\s+/)
      .filter((w) => w.length > 0);
    const wordCount = words.length;

    if (value.trim().length === 0) {
      return { valid: false, error: 'Phrase is required' };
    }
    if (wordCount < 3) {
      return { valid: false, error: 'Phrase must have at least 3 words' };
    }
    if (wordCount > 40) {
      return { valid: false, error: 'Phrase must have at most 40 words' };
    }
    return { valid: true };
  }

  function validateDescriptor(value: string): {
    valid: boolean;
    error?: string;
  } {
    const length = value.trim().length;

    if (length === 0) {
      return { valid: false, error: 'Descriptor is required' };
    }
    if (length > 40) {
      return {
        valid: false,
        error: 'Descriptor must be at most 40 characters',
      };
    }
    return { valid: true };
  }

  const phraseValidation = $derived(
    phraseBlurred ? validatePhrase(phrase) : { valid: true },
  );
  const descriptorValidation = $derived(
    descriptorBlurred ? validateDescriptor(descriptor) : { valid: true },
  );

  const phraseValidations = $derived(() => {
    const validations = [];
    if (phraseValidation.valid) {
      validations.push({
        icon: checkCircle2Icon,
        text: 'Phrase length is valid.',
        iconColor: 'var(--primary)',
      });
    } else {
      validations.push({
        icon: infoIcon,
        text: phraseValidation.error || 'Invalid phrase',
        iconColor: 'var(--destructive-foreground)',
      });
    }
    validations.push({
      icon: infoIcon,
      text: 'Avoid real names for extra safety.',
      iconColor: 'var(--warning-foreground)',
    });
    return validations;
  });

  const descriptorValidations = $derived(() => {
    const validations = [];
    if (descriptorValidation.valid) {
      validations.push({
        icon: checkCircle2Icon,
        text: 'Descriptor is within range.',
        iconColor: 'var(--primary)',
      });
    } else {
      validations.push({
        icon: infoIcon,
        text: descriptorValidation.error || 'Invalid descriptor',
        iconColor: 'var(--destructive-foreground)',
      });
    }
    validations.push({
      icon: sparklesIcon,
      text: 'Short and memorable works best.',
      iconColor: 'var(--accent-foreground)',
    });
    return validations;
  });

  $effect(() => {
    if (hasInputText && generatedPassword) return;
    showQRCode = false;
    qrCodeDataUrl = null;
  });

  // Keep QR bitmap in sync whenever password (or visibility) changes while open.
  $effect(() => {
    if (!showQRCode || !generatedPassword) return;

    const text = generatedPassword;
    let cancelled = false;

    generateQRCode(text)
      .then((url) => {
        if (cancelled) return;
        qrCodeDataUrl = url;
      })
      .catch((err) => {
        if (cancelled) return;
        console.error('Failed to regenerate QR code:', err);
        qrCodeDataUrl = null;
      });

    return () => {
      cancelled = true;
    };
  });
</script>

<main class="adaptive-layout">
  <div class="generator-columns-wrapper">
    <section class="left-column-section">
      <GeneratorHeader />
    <div class="inputs-container">
      <InputField
        label="Password phrase"
        value={phrase}
        placeholder="my mom loves pancake"
        counter={phrase
          ? `${phrase.split(' ').length} / 40 words`
          : '0 / 40 words'}
        helperText="Use 3–40 words, avoid personal data."
        rangeText="3–40 words"
        icon={messageCircleIcon}
        valid={phraseValidation.valid}
        error={!phraseValidation.valid}
        errorText={phraseValidation.error}
        variant="desktop"
        suggestions={['random lyric', 'inside joke', 'made-up story']}
        validations={phraseValidations()}
        onSuggestionClick={(suggestion) =>
          onSuggestionClick?.('phrase', suggestion)}
        onInput={(value) => {
          onPhraseChange?.(value);
        }}
        onBlur={() => {
          phraseBlurred = true;
        }}
      />

      <InputField
        label="Descriptor"
        value={descriptor}
        placeholder="inst"
        counter={descriptor
          ? `${descriptor.length} / 40 chars`
          : '0 / 40 chars'}
        helperText="Describe where this password will be used."
        rangeText="1–40 characters"
        icon={atSignIcon}
        valid={descriptorValidation.valid}
        error={!descriptorValidation.valid}
        errorText={descriptorValidation.error}
        variant="desktop"
        suggestions={['email', 'bank', 'work', 'streaming']}
        validations={descriptorValidations()}
        onSuggestionClick={(suggestion) =>
          onSuggestionClick?.('descriptor', suggestion)}
        onInput={(value) => {
          onDescriptorChange?.(value);
        }}
        onBlur={() => {
          descriptorBlurred = true;
        }}
      />
    </div>

    <div class="password-options">
      <div class="option-group">
        <label class="option-label">
          <span>Length: {passwordLength}</span>
        </label>
        <input
          type="range"
          min="4"
          max="41"
          value={passwordLength}
          class="length-slider"
          oninput={(e) => {
            const length = parseInt(e.currentTarget.value);
            onPasswordLengthChange?.(length);
          }}
          onchange={(e) => {
            const length = parseInt(e.currentTarget.value);
            onPasswordLengthChange?.(length);
          }}
        />
        <div class="option-range">
          <span>4</span>
          <span>41</span>
        </div>
      </div>

      <div class="option-group">
        <label class="checkbox-label">
          <input
            type="checkbox"
            checked={randomizePasswordLength}
            onchange={(e) =>
              onRandomizePasswordLengthChange?.(e.currentTarget.checked)}
            class="checkbox-input"
          />
          <span class="checkbox-text">Randomize password length</span>
        </label>
      </div>

      <div class="option-group">
        <label class="checkbox-label">
          <input
            type="checkbox"
            checked={true}
            disabled
            class="checkbox-input"
          />
          <span class="checkbox-text">Advanced special symbols</span>
        </label>
      </div>
    </div>
    </section>

    <section class="middle-column-section">
    <SecurityScore
      passwordLength={generatedPassword ? generatedPassword.length : passwordLength}
      {useSpecialSymbols}
    />

    <PreviewCard
      password={generatedPassword}
      length={generatedPassword ? generatedPassword.length : passwordLength}
      variant="desktop"
      disabled={!hasInputText}
      {onCopy}
    />

    <button
      class="copy-password-btn"
      onclick={handleCopyPassword}
      disabled={!hasInputText || !generatedPassword}
    >
      <div class="icon-wrapper">
        {#if copied}
          {@html checkIcon}
        {:else}
          {@html copyIcon}
        {/if}
      </div>
      Copy password
    </button>

    <div class="qr-code-container">
      <button
        class="qr-code-btn {showQRCode ? 'expanded' : ''}"
        onclick={handleGenerateQR}
        disabled={!hasInputText || !generatedPassword}
      >
        {@html qrCodeIcon}
        <span>Create QR code</span>
      </button>
      {#if showQRCode && qrCodeDataUrl}
        <div class="qr-code-display">
          <img src={qrCodeDataUrl} alt="QR Code" />
        </div>
      {/if}
    </div>
    </section>
  </div>

  <section class="tech-panel-section">
    <TechPanel />
  </section>
</main>

<style>
  .adaptive-layout {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
    padding: 0;
    width: 100%;
    max-width: 100%;
    overflow-x: hidden;
  }

  .generator-columns-wrapper {
    width: 100%;
    max-width: 100%;
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .tech-panel-section {
    width: 100%;
    max-width: 100%;
    margin-top: var(--space-6);
  }

  .left-column-section {
    background-color: var(--card);
    border-radius: var(--radius-lg);
    border: 1px solid var(--border);
    padding: var(--space-4);
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    margin-top: 0;
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
  }

  .middle-column-section {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
  }

  @media (max-width: 1023px) {
    .middle-column-section {
      flex-direction: column-reverse;
    }
  }

  .inputs-container {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .copy-password-btn {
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
    gap: var(--space-2);
    cursor: pointer;
    transition: opacity 0.2s;
  }

  .copy-password-btn:hover {
    opacity: 0.9;
  }

  .copy-password-btn:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }

  .copy-password-btn .icon-wrapper {
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .copy-password-btn .icon-wrapper :global(svg) {
    font-size: 20px;
    color: currentColor;
  }

  .qr-code-container {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  .qr-code-btn {
    background-color: transparent;
    color: var(--muted-foreground);
    height: 36px;
    width: 100%;
    border-radius: var(--radius-md);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-normal);
    font-family: var(--font-family-body);
    border: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-2);
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .qr-code-btn.expanded {
    margin-bottom: 0;
  }

  .qr-code-btn:hover {
    background-color: var(--muted);
    color: var(--foreground);
    border-color: var(--border);
  }

  .qr-code-btn:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }

  .qr-code-btn:disabled:hover {
    background-color: transparent;
    color: var(--muted-foreground);
    border-color: var(--border);
  }

  .qr-code-btn :global(svg) {
    width: 16px;
    height: 16px;
    color: currentColor;
    flex-shrink: 0;
  }

  .qr-code-btn span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .qr-code-display {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: var(--space-4);
    background-color: var(--card);
    border-radius: var(--radius-lg);
    border: 1px solid var(--border);
    animation: fadeIn 0.3s ease;
  }

  .qr-code-display {
    max-width: 100%;
    overflow: hidden;
  }

  .qr-code-display img {
    width: 100%;
    max-width: 200px;
    height: auto;
    aspect-ratio: 1;
    image-rendering: pixelated;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .generate-row {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
    margin-top: var(--space-1);
  }

  .generate-subtext {
    font-size: var(--font-size-xs);
    font-family: var(--font-family-body);
    color: var(--muted-foreground);
    text-align: center;
  }

  .password-options {
    background-color: var(--background);
    border-radius: var(--radius-lg);
    border: 1px solid var(--border);
    padding: var(--space-3);
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  .option-group {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }

  .option-label {
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
    font-family: var(--font-family-body);
    color: var(--foreground);
  }

  .length-slider {
    width: 100%;
    height: 6px;
    border-radius: 3px;
    background: var(--muted);
    outline: none;
    -webkit-appearance: none;
    appearance: none;
  }

  .length-slider::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: var(--primary);
    cursor: pointer;
    border: 2px solid var(--card);
  }

  .length-slider::-moz-range-thumb {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: var(--primary);
    cursor: pointer;
    border: 2px solid var(--card);
  }

  .option-range {
    display: flex;
    justify-content: space-between;
    font-size: var(--font-size-xs);
    font-family: var(--font-family-body);
    color: var(--muted-foreground);
  }

  .checkbox-label {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    cursor: pointer;
    font-size: var(--font-size-sm);
    font-family: var(--font-family-body);
    color: var(--foreground);
  }

  .checkbox-input {
    width: 18px;
    height: 18px;
    cursor: pointer;
    accent-color: var(--primary);
  }

  .checkbox-text {
    user-select: none;
  }

  /* Tablet */
  @media (min-width: 768px) and (max-width: 1023px) {
    .generator-columns-wrapper {
      width: 100%;
      min-width: 0;
    }

    .left-column-section,
    .middle-column-section {
      width: 100%;
      min-width: 0;
    }
  }

  /* Desktop: center the two main columns vertically and put tech panel below */
  @media (min-width: 1024px) {
    .adaptive-layout {
      flex: 1;
    }

    .generator-columns-wrapper {
      display: grid;
      grid-template-columns: minmax(280px, 1fr) minmax(280px, 1fr);
      gap: var(--space-4);
      align-items: start;
      max-width: 960px;
      margin: auto;
      width: 100%;
    }

    .left-column-section,
    .middle-column-section {
      min-width: 0;
      max-width: 100%;
      box-sizing: border-box;
    }

    .tech-panel-section {
      max-width: 960px;
      margin: 0 auto;
      width: 100%;
    }
  }
</style>
