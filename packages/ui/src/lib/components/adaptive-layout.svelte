<script lang="ts">
  import GeneratorHeader from './generator-header.svelte';
  import InputField from './input-field.svelte';
  import PreviewCard from './preview-card.svelte';
  import SecurityScore from './security-score.svelte';
  import TechPanel from './tech-panel.svelte';
  import { messageCircleIcon, atSignIcon, copyIcon, checkIcon, qrCodeIcon } from '$lib/svg';
  import { checkCircle2Icon, infoIcon, sparklesIcon } from '$lib/svg';

  interface Props {
    phrase?: string;
    descriptor?: string;
    generatedPassword?: string;
    passwordLength?: number;
    useSpecialSymbols?: boolean;
    onGenerate?: () => void;
    onSuggestionClick?: (field: 'phrase' | 'descriptor', suggestion: string) => void;
    onPasswordLengthChange?: (length: number) => void;
    onSpecialSymbolsChange?: (use: boolean) => void;
    onPhraseChange?: (phrase: string) => void;
    onDescriptorChange?: (descriptor: string) => void;
    onCopy?: () => void;
    onGenerateQR?: () => void;
  }

  let {
    phrase = '',
    descriptor = '',
    generatedPassword = 'mMlp!24_INST',
    passwordLength = 14,
    useSpecialSymbols = true,
    onGenerate,
    onSuggestionClick,
    onPasswordLengthChange,
    onSpecialSymbolsChange,
    onPhraseChange,
    onDescriptorChange,
    onCopy,
    onGenerateQR
  }: Props = $props();

  let copied = $state(false);
  let copyTimeout: ReturnType<typeof setTimeout> | null = null;
  let showQRCode = $state(false);
  let qrCodeDataUrl = $state<string | null>(null);
  let phraseBlurred = $state(false);
  let descriptorBlurred = $state(false);

  async function handleCopyPassword() {
    if (!generatedPassword) return;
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
    if (showQRCode) {
      showQRCode = false;
      qrCodeDataUrl = null;
      return;
    }

    if (!generatedPassword) return;

    try {
      // Generate QR code using a simple approach
      // For production, you'd want to use a library like 'qrcode' or 'qrcode-generator'
      const qrCode = await generateQRCode(generatedPassword);
      qrCodeDataUrl = qrCode;
      showQRCode = true;
      onGenerateQR?.();
    } catch (err) {
      console.error('Failed to generate QR code:', err);
    }
  }

  async function generateQRCode(text: string): Promise<string> {
    // Simple QR code generation using a data URL approach
    // In production, use a proper QR code library
    const size = 200;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    
    if (!ctx) throw new Error('Could not get canvas context');
    
    // White background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size);
    
    // Simple pattern (in production, use a QR code library)
    // For now, we'll create a simple placeholder pattern
    ctx.fillStyle = '#000000';
    const cellSize = size / 25;
    
    // Create a simple pattern that represents the password
    for (let i = 0; i < 25; i++) {
      for (let j = 0; j < 25; j++) {
        const hash = (i * 25 + j + text.charCodeAt((i * 25 + j) % text.length)) % 3;
        if (hash === 0) {
          ctx.fillRect(i * cellSize, j * cellSize, cellSize, cellSize);
        }
      }
    }
    
    // Add corner markers (QR code style)
    ctx.fillStyle = '#000000';
    // Top-left
    ctx.fillRect(0, 0, cellSize * 7, cellSize * 7);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(cellSize, cellSize, cellSize * 5, cellSize * 5);
    ctx.fillStyle = '#000000';
    ctx.fillRect(cellSize * 2, cellSize * 2, cellSize * 3, cellSize * 3);
    
    // Top-right
    ctx.fillStyle = '#000000';
    ctx.fillRect(size - cellSize * 7, 0, cellSize * 7, cellSize * 7);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(size - cellSize * 6, cellSize, cellSize * 5, cellSize * 5);
    ctx.fillStyle = '#000000';
    ctx.fillRect(size - cellSize * 5, cellSize * 2, cellSize * 3, cellSize * 3);
    
    // Bottom-left
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, size - cellSize * 7, cellSize * 7, cellSize * 7);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(cellSize, size - cellSize * 6, cellSize * 5, cellSize * 5);
    ctx.fillStyle = '#000000';
    ctx.fillRect(cellSize * 2, size - cellSize * 5, cellSize * 3, cellSize * 3);
    
    return canvas.toDataURL('image/png');
  }

  function validatePhrase(value: string): { valid: boolean; error?: string } {
    const words = value.trim().split(/\s+/).filter(w => w.length > 0);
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

  function validateDescriptor(value: string): { valid: boolean; error?: string } {
    const length = value.trim().length;
    
    if (length === 0) {
      return { valid: false, error: 'Descriptor is required' };
    }
    if (length > 40) {
      return { valid: false, error: 'Descriptor must be at most 40 characters' };
    }
    return { valid: true };
  }

  const phraseValidation = $derived(phraseBlurred ? validatePhrase(phrase) : { valid: true });
  const descriptorValidation = $derived(descriptorBlurred ? validateDescriptor(descriptor) : { valid: true });

  const phraseValidations = $derived(() => {
    const validations = [];
    if (phraseValidation.valid) {
      validations.push({ icon: checkCircle2Icon, text: 'Phrase length is valid.', iconColor: 'var(--primary)' });
    } else {
      validations.push({ icon: infoIcon, text: phraseValidation.error || 'Invalid phrase', iconColor: 'var(--destructive-foreground)' });
    }
    validations.push({ icon: infoIcon, text: 'Avoid real names for extra safety.', iconColor: 'var(--warning-foreground)' });
    return validations;
  });

  const descriptorValidations = $derived(() => {
    const validations = [];
    if (descriptorValidation.valid) {
      validations.push({ icon: checkCircle2Icon, text: 'Descriptor is within range.', iconColor: 'var(--primary)' });
    } else {
      validations.push({ icon: infoIcon, text: descriptorValidation.error || 'Invalid descriptor', iconColor: 'var(--destructive-foreground)' });
    }
    validations.push({ icon: sparklesIcon, text: 'Short and memorable works best.', iconColor: 'var(--accent-foreground)' });
    return validations;
  });
</script>

<main class="adaptive-layout">
  <section class="left-column-section">
    <GeneratorHeader />
    <div class="inputs-container">
      <InputField
        label="Password phrase"
        value={phrase}
        placeholder="my mom loves pancake"
        counter={phrase ? `${phrase.split(' ').length} / 40 words` : '0 / 40 words'}
        helperText="Use 3–40 words, avoid personal data."
        rangeText="3–40 words"
        icon={messageCircleIcon}
        valid={phraseValidation.valid}
        error={!phraseValidation.valid}
        errorText={phraseValidation.error}
        variant="desktop"
        suggestions={['random lyric', 'inside joke', 'made-up story']}
        validations={phraseValidations()}
        onSuggestionClick={(suggestion) => onSuggestionClick?.('phrase', suggestion)}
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
        counter={descriptor ? `${descriptor.length} / 40 chars` : '0 / 40 chars'}
        helperText="Describe where this password will be used."
        rangeText="1–40 characters"
        icon={atSignIcon}
        valid={descriptorValidation.valid}
        error={!descriptorValidation.valid}
        errorText={descriptorValidation.error}
        variant="desktop"
        suggestions={['email', 'bank', 'work', 'streaming']}
        validations={descriptorValidations()}
        onSuggestionClick={(suggestion) => onSuggestionClick?.('descriptor', suggestion)}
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
          min="8"
          max="64"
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
          <span>8</span>
          <span>64</span>
        </div>
      </div>

      <div class="option-group">
        <label class="checkbox-label">
          <input
            type="checkbox"
            checked={useSpecialSymbols}
            onchange={(e) => onSpecialSymbolsChange?.(e.currentTarget.checked)}
            class="checkbox-input"
          />
          <span class="checkbox-text">Advanced special symbols</span>
        </label>
      </div>
    </div>
  </section>

  <section class="middle-column-section">
    <SecurityScore password={generatedPassword} passwordLength={passwordLength} useSpecialSymbols={useSpecialSymbols} />
    
    <PreviewCard 
      password={generatedPassword} 
      length={generatedPassword.length} 
      variant="desktop" 
      onCopy={onCopy}
    />
    
    <button class="copy-password-btn" onclick={handleCopyPassword}>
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
      <button class="qr-code-btn {showQRCode ? 'expanded' : ''}" onclick={handleGenerateQR}>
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

  <section class="right-column-section">
    <TechPanel />
  </section>
</main>

<style>
  .adaptive-layout {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 0;
    width: 100%;
    max-width: 100%;
    overflow-x: hidden;
  }

  .left-column-section {
    background-color: var(--card);
    border-radius: var(--radius-lg);
    border: 1px solid var(--border);
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    margin-top: 0;
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
  }

  .middle-column-section,
  .right-column-section {
    display: flex;
    flex-direction: column;
    gap: 16px;
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
  }

  .inputs-container {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .middle-column-section {
    display: flex;
    flex-direction: column;
    gap: 16px;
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
    gap: 8px;
    cursor: pointer;
    transition: opacity 0.2s;
  }

  .copy-password-btn:hover {
    opacity: 0.9;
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
    gap: 12px;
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
    gap: 6px;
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
    padding: 16px;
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
    gap: 6px;
    margin-top: 4px;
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
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .option-group {
    display: flex;
    flex-direction: column;
    gap: 6px;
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
    gap: 8px;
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

  .right-column-section {
    display: flex;
    width: 100%;
    max-width: 100%;
  }

  /* Tablet */
  @media (min-width: 768px) and (max-width: 1023px) {
    .adaptive-layout {
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding: 0;
    }

    .left-column-section,
    .middle-column-section,
    .right-column-section {
      width: 100%;
      min-width: 0;
    }
  }

  /* Desktop */
  @media (min-width: 1024px) {
    .adaptive-layout {
      display: grid;
      grid-template-columns: minmax(280px, 1fr) minmax(280px, 1fr) minmax(280px, 1fr);
      gap: 20px;
      align-items: start;
      padding: 0;
      width: 100%;
      max-width: 100%;
      overflow-x: hidden;
    }

    .left-column-section,
    .middle-column-section,
    .right-column-section {
      min-width: 0;
      max-width: 100%;
      margin-top: 0;
      padding-top: 0;
      box-sizing: border-box;
    }

    .right-column-section {
      display: flex;
    }
  }
</style>
