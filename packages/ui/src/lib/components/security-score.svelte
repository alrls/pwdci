<script lang="ts">
  interface Props {
    passwordLength?: number;
    useSpecialSymbols?: boolean;
  }

  let {
    passwordLength = 16,
    useSpecialSymbols = true,
  }: Props = $props();

  /** E = log2(R^L) = L * log2(R). Uses L*log2(R) so we never compute R^L (overflows in JS). */
  function calculateEntropy(length: number, useSpecial: boolean): number {
    if (length <= 0) return 0;

    const R = 26 + 26 + 10 + (useSpecial ? 32 : 0);
    return Math.round(length * Math.log2(R));
  }

  /** log10(seconds) for average offline brute force: ~0.5 * 2^E guesses at given rate. */
  function log10MeanCrackSeconds(
    entropyBits: number,
    guessesPerSecond: number,
  ): number {
    if (entropyBits <= 0) return -Infinity;
    if (guessesPerSecond <= 0) return Infinity;
    return (
      (entropyBits - 1) * Math.log10(2) - Math.log10(guessesPerSecond)
    );
  }

  const SECONDS_PER_YEAR = 365.25 * 24 * 60 * 60;

  /** Short-scale names through decillion */
  function formatLargeYears(years: number): string {
    const scales: [number, string][] = [
      [1e33, 'decillion'],
      [1e30, 'nonillion'],
      [1e27, 'octillion'],
      [1e24, 'septillion'],
      [1e21, 'sextillion'],
      [1e18, 'quintillion'],
      [1e15, 'quadrillion'],
      [1e12, 'trillion'],
      [1e9, 'billion'],
      [1e6, 'million'],
      [1e3, 'thousand'],
    ];
    for (const [n, name] of scales) {
      if (years >= n) {
        const v = years / n;
        const digits = v >= 100 ? 0 : v >= 10 ? 1 : 2;
        return `${v.toFixed(digits)} ${name}`;
      }
    }
    return years.toString();
  }

  function calculateStrength(
    entropy: number,
    length: number,
    useSpecial: boolean,
  ): 'weak' | 'medium-weak' | 'medium' | 'strong' {
    if (entropy >= 131) return 'strong';

    let score = entropy;

    if (length < 10) score -= 10;
    else if (length < 14) score -= 5;
    else if (length >= 20) score += 10;

    if (!useSpecial) score -= 5;

    if (score >= 60) return 'medium';
    if (score >= 40) return 'medium-weak';
    return 'weak';
  }

  const entropy = $derived(calculateEntropy(passwordLength, useSpecialSymbols));
  const strength = $derived(
    calculateStrength(entropy, passwordLength, useSpecialSymbols),
  );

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
    // Order-of-magnitude peak offline rate: large GPU/ASIC farms can exceed 10¹⁰/s
    // for simple checks; 10¹²/s is a round “very well funded / specialized” ceiling
    // for modeling (real attacks vary by algorithm, cost, and verifier limits).
    const guessesPerSecond = 1_000_000_000_000;
    const log10s = log10MeanCrackSeconds(entropy, guessesPerSecond);

    const minute = 60;
    const hour = 60 * minute;
    const day = 24 * hour;
    const year = SECONDS_PER_YEAR;
    const log10SecMin = Math.log10(60);
    const log10SecHour = Math.log10(hour);
    const log10SecDay = Math.log10(day);
    const log10SecYear = Math.log10(year);
    /** Match ~"10,000 years" breakpoint in linear model */
    const log10HugeYears = Math.log10(10_000 * year);

    const seconds =
      Number.isFinite(log10s) && log10s < 290
        ? Math.max(Number.MIN_VALUE, Math.pow(10, log10s))
        : Number.POSITIVE_INFINITY;

    let label = '';
    let note = '';

    if (!Number.isFinite(log10s) || log10s < -3) {
      label = '< 1 second';
      note =
        'Instant for you, busywork for silicon. Model says random dice—attackers may guess your pet.';
    } else if (log10s < log10SecMin) {
      const s = Math.max(1, Math.round(seconds));
      label = s <= 1 ? '< 1 second' : `${s} seconds`;
      note =
        'Trillion guesses/sec fantasy league. Reality: hash bills, cooling, drama, phishing.';
    } else if (log10s < log10SecHour) {
      const m = Math.max(1, Math.round(seconds / minute));
      label = `${m} minute${m === 1 ? '' : 's'}`;
      note =
        'One good doom-scroll. One bad assumption about GPU patience.';
    } else if (log10s < log10SecDay) {
      const h = Math.max(1, Math.round(seconds / hour));
      label = `${h} hour${h === 1 ? '' : 's'}`;
      note =
        'Still “Phase 1” energy. Not “we’re done here” energy.';
    } else if (log10s < log10SecYear) {
      const d = Math.max(1, Math.round(seconds / day));
      label = `${d} day${d === 1 ? '' : 's'}`;
      note =
        'Earth blinks; a funded cluster just warms up the room.';
    } else if (log10s < log10HugeYears) {
      const log10Y = log10s - log10SecYear;
      const y = Math.max(1, Math.round(Math.pow(10, log10Y)));
      label = y >= 1_000 ? `${formatLargeYears(y)} years` : `${y} years`;
      if (y < 10) {
        note =
          'Phone dies of boredom first. Even later AGI might tap out.';
      } else if (y < 100) {
        note =
          'Humans age out. Excel tabs—and maybe cured diseases—do not.';
      } else if (y < 1_000) {
        note =
          'Empires get sequels. Sun’s still on main sequence. Budgets read the fine print.';
      } else {
        note =
          'Your rig rage-quits. Assume fusion farms + smarter chips—still warming up.';
      }
    } else {
      const log10Years = log10s - log10SecYear;
      let yearsRounded: number;

      if (log10Years > 290 || !Number.isFinite(log10Years)) {
        yearsRounded = Number.POSITIVE_INFINITY;
        label = Number.isFinite(log10Years)
          ? `More than 10^${Math.floor(log10Years)} years`
          : 'More than … years (model out of float range)';
      } else {
        yearsRounded = Math.max(1, Math.round(Math.pow(10, log10Years)));
        label = `More than ${formatLargeYears(yearsRounded)} years`;
      }

      const noteLogYears =
        Number.isFinite(yearsRounded) && yearsRounded < Number.POSITIVE_INFINITY
          ? Math.log10(yearsRounded)
          : log10Years;

      if (noteLogYears >= 33) {
        note =
          'Assume Sun’s red-giant era, AGI, and a post-disease humanity—“year” still cosplay here.';
      } else if (noteLogYears >= 30) {
        note =
          'Galaxies drift, AGI files taxes, medicine clears the queue—notation’s comfort animal.';
      } else if (noteLogYears >= 27) {
        note =
          'Glacier at stand-up. Still beats this—even if we cure aging first.';
      } else if (noteLogYears >= 24) {
        note =
          'Galaxies rebrand; Dyson sketches ship; you’re still on hold.';
      } else if (noteLogYears >= 21) {
        note =
          'Stars burn out in the syllabus before this brute-force final.';
      } else if (noteLogYears >= 18) {
        note =
          'Cosmic timescales; terrestrial spreadsheets—weird flex either way.';
      } else if (noteLogYears >= 15) {
        note =
          'Zeros with main-character energy. AGI would still batch-run this.';
      } else if (noteLogYears >= Math.log10(5_000_000_000)) {
        note =
          'Sun swells into a red giant ~billions of yrs—this estimate strolls in later.';
      } else if (noteLogYears >= Math.log10(1_000_000_000)) {
        note =
          'Earth’s whole arc; maybe AGI + medicine caught up—reuse still gets hacked first.';
      } else if (noteLogYears >= Math.log10(10_000_000)) {
        note =
          'Future: smart machines, healthier humans, weirder phishing—same password still worse.';
      } else {
        note =
          'Outlasts dynasties. Not “password123” on seventeen sites.';
      }
    }

    return {
      title: 'Estimated crack time (offline, modeled):',
      value: label,
      note,
    };
  });
</script>

<div class="security-score">
  <div class="security-header">Reliability</div>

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
        stroke-dasharray={141.37}
        stroke-dashoffset={141.37 * (1 - strengthPercentage / 100)}
        stroke-linecap="butt"
      />
    </svg>
    <div class="strength-label-container">
      <div class="strength-badge {strengthColorClass()}">
        {strength === 'strong'
          ? 'Strong'
          : strength === 'medium'
            ? 'Good'
            : strength === 'medium-weak'
              ? 'Fair'
              : 'Weak'}
      </div>
    </div>
  </div>

  <div class="separator"></div>

  <div class="entropy-display">
    <div class="entropy-label">Entropy</div>
    <div class="entropy-value">{entropy} bits</div>
  </div>

  <div class="security-text">
    <div class="security-title">{securityText().title}</div>
    <div class="security-value">{securityText().value}</div>
    {#if securityText().note}
      <div class="security-note">{securityText().note}</div>
    {/if}
  </div>
</div>

<style>
  .security-score {
    background-color: var(--card);
    border-radius: var(--radius-lg);
    border: 1px solid var(--border);
    padding: var(--space-5);
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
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
    transition:
      stroke-dasharray 0.3s,
      stroke 0.3s;
  }

  .strength-bg {
    transition: stroke 0.3s;
  }

  .strength-fill {
    transition:
      stroke-dashoffset 0.3s,
      stroke 0.3s;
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
    padding: var(--space-2) var(--space-4);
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
    margin: var(--space-1) 0;
  }

  .entropy-display {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-1);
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
    gap: var(--space-1);
  }

  .security-title,
  .security-note {
    white-space: normal;
    overflow-wrap: anywhere;
  }

  .security-value {
    width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .security-note {
    margin-top: var(--space-2);
  }
</style>
