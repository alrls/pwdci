<script lang="ts">
  interface Props {
    password?: string;
    passwordLength?: number;
    useSpecialSymbols?: boolean;
  }

  let {
    password = '',
    passwordLength = 14,
    useSpecialSymbols = true
  }: Props = $props();

  function calculateEntropy(length: number, useSpecial: boolean): number {
    if (length === 0) return 0;
    
    // Calculate charset size based on settings (assuming all character types are available)
    let charsetSize = 0;
    charsetSize += 26; // lowercase
    charsetSize += 26; // uppercase
    charsetSize += 10; // digits
    if (useSpecial) charsetSize += 32; // special characters
    
    if (charsetSize === 0) return 0;
    
    // Entropy = log2(charsetSize^length) = length * log2(charsetSize)
    return Math.round(length * Math.log2(charsetSize));
  }

  function calculateStrength(entropy: number, length: number, useSpecial: boolean): 'weak' | 'medium-weak' | 'medium' | 'strong' {
    // Calculate based on entropy and length
    let score = entropy;
    
    // Adjust score based on length
    if (length < 10) score -= 10;
    else if (length < 14) score -= 5;
    else if (length >= 20) score += 10;
    
    // Adjust based on special symbols
    if (!useSpecial) score -= 5;
    
    if (score >= 80) return 'strong';
    if (score >= 60) return 'medium';
    if (score >= 40) return 'medium-weak';
    return 'weak';
  }

  const entropy = $derived(calculateEntropy(passwordLength, useSpecialSymbols));
  const strength = $derived(calculateStrength(entropy, passwordLength, useSpecialSymbols));
  
  const strengthColorClass = $derived(() => {
    if (strength === 'strong') return 'strength-strong';
    if (strength === 'medium') return 'strength-medium';
    if (strength === 'medium-weak') return 'strength-medium-weak';
    return 'strength-weak';
  });
  
  const strengthPercentage = $derived.by(() => {
    if (strength === 'strong') return 100;
    if (strength === 'medium') return 75;
    if (strength === 'medium-weak') return 50;
    return 25;
  });
  
  const securityText = $derived(() => {
    if (strength === 'strong') return ['Thousands of years to hack this', 'password'];
    if (strength === 'medium') return ['Years to hack this', 'password'];
    if (strength === 'medium-weak') return ['Months to hack this', 'password'];
    return ['Days to hack this', 'password'];
  });
</script>

<div class="security-score">
  <div class="security-header">Security score</div>
  
  <div class="strength-circle">
    <svg class="strength-svg" viewBox="0 0 100 50">
      <path
        class="strength-bg"
        d="M 5 50 A 45 45 0 0 1 95 50"
        fill="none"
        stroke="var(--muted)"
        stroke-width="12"
      />
      <path
        class="strength-fill {strengthColorClass()}"
        d="M 5 50 A 45 45 0 0 1 95 50"
        fill="none"
        stroke-width="12"
        stroke-dasharray="{141.37}"
        stroke-dashoffset={141.37 * (1 - strengthPercentage / 100)}
        stroke-linecap="butt"
      />
    </svg>
    <div class="strength-label-container">
      <div class="strength-badge {strengthColorClass()}">
        {strength === 'strong' ? 'Strong' : strength === 'medium' ? 'Medium' : strength === 'medium-weak' ? 'Fair' : 'Weak'}
      </div>
    </div>
  </div>
  
  <div class="separator"></div>
  
  <div class="entropy-display">
    <div class="entropy-label">Entropy</div>
    <div class="entropy-value">{entropy} bE</div>
  </div>
  
  <div class="security-text">
    {#each securityText() as line}
      <div>{line}</div>
    {/each}
  </div>
  
  <a href="https://en.wikipedia.org/wiki/Password_strength" target="_blank" rel="noopener noreferrer" class="vulnerability-link">Is my password vulnerable?</a>
</div>

<style>
  .security-score {
    background-color: var(--card);
    border-radius: var(--radius-lg);
    border: 1px solid var(--border);
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  .security-header {
    font-size: var(--font-size-xl);
    font-weight: var(--font-weight-semibold);
    font-family: var(--font-family-body);
    color: var(--foreground);
  }

  .strength-circle {
    position: relative;
    width: 180px;
    height: 100px;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    margin: 0 auto;
  }

  .strength-svg {
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    overflow: visible;
  }

  .strength-circle :global(path.strength-fill) {
    transition: stroke-dasharray 0.3s, stroke 0.3s;
  }

  .strength-bg {
    transition: stroke 0.3s;
  }

  .strength-fill {
    transition: stroke-dashoffset 0.3s, stroke 0.3s;
  }

  .strength-fill.strength-strong {
    stroke: var(--primary);
  }

  .strength-fill.strength-medium {
    stroke: var(--accent);
  }

  .strength-fill.strength-medium-weak {
    stroke: #f59e0b;
  }

  .strength-fill.strength-weak {
    stroke: var(--destructive-foreground);
  }

  .strength-label-container {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .strength-badge {
    padding: 6px 14px;
    border-radius: var(--radius-xl);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-semibold);
    font-family: var(--font-family-body);
  }

  .strength-badge.strength-strong {
    background-color: var(--primary);
    color: var(--primary-foreground);
  }

  .strength-badge.strength-medium {
    background-color: var(--accent);
    color: var(--accent-foreground);
  }

  .strength-badge.strength-medium-weak {
    background-color: #f59e0b;
    color: #000000;
  }

  .strength-badge.strength-weak {
    background-color: var(--destructive-foreground);
    color: #ffffff;
  }

  .separator {
    width: 100%;
    height: 1px;
    background-color: var(--border);
    margin: 4px 0;
  }

  .entropy-display {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
  }

  .entropy-label {
    font-size: var(--font-size-xs);
    font-family: var(--font-family-body);
    color: var(--muted-foreground);
  }

  .entropy-value {
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-semibold);
    font-family: var(--font-family-body);
    color: var(--foreground);
  }

  .security-text {
    font-size: var(--font-size-sm);
    font-family: var(--font-family-body);
    color: var(--muted-foreground);
    text-align: center;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .vulnerability-link {
    font-size: var(--font-size-sm);
    font-family: var(--font-family-body);
    color: var(--primary);
    text-decoration: underline;
    text-align: center;
    cursor: pointer;
    transition: opacity 0.2s;
    display: block;
    width: 100%;
    margin: 0 auto;
  }

  .vulnerability-link:hover {
    opacity: 0.8;
  }
</style>

