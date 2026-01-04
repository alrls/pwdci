<script lang="ts">
  import { getState } from "$lib/state.svelte";
  import { createInstance } from "@pwdci/sdk";
  import { TryOutService } from "$lib/services";
  import { eyeIcon, eyeOffIcon } from "$lib/svg";

  let secretPhrase = "";
  let descriptor = "";
  let showSecretPhrase = false;
  let showDescriptor = false;
  let copied = false;
  let copyTimeout: any;

  $: isSecretPhraseValid = secretPhrase.length >= 5;
  $: isDescriptorValid = descriptor.length >= 2;

  function exploreValues() {
    secretPhrase = TryOutService.getRandomSecretPhrase();
    descriptor = TryOutService.getRandomDescriptor();
    showSecretPhrase = true;
    showDescriptor = true;
  }

  async function copyPassword() {
    const pwdciInstance = createInstance({
      version: getState().version,
    });

    const value = await pwdciInstance.getPasswordFromCreds(
      secretPhrase,
      descriptor,
    );
    try {
      await navigator.clipboard.writeText(value);
      copied = true;
      clearTimeout(copyTimeout);
      copyTimeout = setTimeout(() => (copied = false), 1200);
    } catch (e) {
      copied = false;
    }
  }
</script>

<form class="form" on:submit|preventDefault>
  <div class="form__field">
    <label for="secret-input" class="sr-only">Secret phrase</label>
    <input
      id="secret-input"
      type={showSecretPhrase ? "text" : "password"}
      class="form__input"
      autocomplete="current-password"
      placeholder="Secret phrase"
      bind:value={secretPhrase}
      required
      aria-label="Secret phrase"
    />
    <button
      type="button"
      class="form__icon-button"
      aria-label={showSecretPhrase
        ? "Hide secret phrase"
        : "Show secret phrase"}
      aria-pressed={showSecretPhrase}
      tabindex="0"
      title={showSecretPhrase ? "Hide value" : "Show value"}
      on:click={() => (showSecretPhrase = !showSecretPhrase)}
    >
      {@html showSecretPhrase ? eyeOffIcon : eyeIcon}
    </button>
  </div>
  <div class="form__field" hidden={!isSecretPhraseValid}>
    <label for="descriptor-input" class="sr-only">Descriptor</label>
    <input
      id="descriptor-input"
      type={showDescriptor ? "text" : "password"}
      class="form__input"
      placeholder="Descriptor"
      autocomplete="off"
      bind:value={descriptor}
      aria-label="Descriptor"
      minlength="1"
    />
    <button
      type="button"
      class="form__icon-button"
      aria-label={showDescriptor ? "Hide descriptor" : "Show descriptor"}
      aria-pressed={showDescriptor}
      tabindex="0"
      title={showDescriptor ? "Hide value" : "Show value"}
      on:click={() => (showDescriptor = !showDescriptor)}
      >
      {@html showDescriptor ? eyeOffIcon : eyeIcon}
    </button>
  </div>
  <div
    class="form__try"
    on:click={() => {
      exploreValues();
      showSecretPhrase = true;
      showDescriptor = true;
    }}
    role="button"
    aria-label="Try it out, see examples"
  >
    Try it out - see examples
  </div>
  <div class="form__actions">
    {#if isDescriptorValid && isSecretPhraseValid}
      <button
        type="button"
        class="form__copy-btn {copied ? 'copied' : ''} form__copy-btn--visible"
        aria-label={copied ? "Copied!" : "Copy secret phrase and descriptor"}
        title={copied ? "Copied!" : "Copy to clipboard"}
        on:click={copyPassword}
        tabindex="0"
      >
        {copied ? "Copied!" : "Copy"}
      </button>
    {/if}
  </div>
</form>

<style>
  .form {
    width: 100%;
    max-width: 860px;
    box-sizing: border-box;
    margin-left: auto;
    margin-right: auto;
  }

  .form {
    background: var(--card-background);
    border-radius: 1.2rem;
    padding: 2rem 2.2rem;
    box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.03);
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
    margin-bottom: 1.1rem;
  }
  @media (max-width: 900px) {
    .form {
      max-width: 99vw;
      padding: 0.6rem !important;
    }
  }
  .form__field {
    position: relative;
    width: 100%;
    margin-bottom: 0.15rem;
  }
  .form__input {
    width: 100%;
    box-sizing: border-box;
    padding: 1.04rem 3.2rem 1.04rem 1.1rem;
    font-size: 1.13rem;
    background: var(--input-background);
    border: 1.5px solid #4b4b4f;
    border-radius: 0.8rem;
    color: var(--input-text);
    outline: none;
    transition:
      border-color 0.2s,
      background 0.2s;
    min-height: 2.45rem;
    font-weight: 500;
  }
  .form__input::placeholder {
    color: var(--placeholder-color);
  }
  /* .form__input--hidden {
    max-height: 0;
    opacity: 0;
    padding: 0;
    margin: 0;
    border: none;
    pointer-events: none;
    overflow: hidden;
    transition: all 0.4s;
  }
  .form__input--visible {
    opacity: 1;
    max-height: 200px;
    margin-top: 0.35rem;
    transition: all 0.4s;
  } */
  .form__icon-button {
    position: absolute;
    right: 0.8rem;
    top: 50%;
    transform: translateY(-50%);
    background: none;
    border: none;
    cursor: pointer;
    color: var(--placeholder-color);
    display: flex;
    align-items: center;
    justify-content: center;
    height: 2.2rem;
    width: 2.2rem;
    z-index: 2;
    border-radius: 50%;
    font-size: 1.1rem;
    transition: background 0.18s;
  }
  .form__icon-button:hover,
  .form__icon-button:focus {
    background: rgba(140, 140, 140, 0.14);
  }

  .form__actions {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 0.6rem;
    margin-top: 0.22rem;
    transition: height 0.35s;
  }
  .form__copy-btn {
    padding: 0.98rem 2rem;
    background: var(--button-background);
    color: var(--button-text);
    border: none;
    border-radius: 1rem;
    font-weight: 700;
    font-size: 1.05rem;
    cursor: pointer;
    border: 1.5px solid var(--placeholder-color);
    transition:
      background 0.3s,
      box-shadow 0.3s,
      opacity 0.22s,
      transform 0.18s,
      color 0.22s;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 2px 18px 0 rgba(0, 0, 0, 0.04);
    min-width: 90px;
    min-height: 48px;
    position: relative;
    outline: none;
  }
  .form__copy-btn.copied {
    color: #10b981;
    background: #e8fff2;
    border-color: #10b981;
    transition:
      background 0.3s,
      color 0.22s;
    animation: popCopy 0.33s;
  }
  @keyframes popCopy {
    0% {
      transform: scale(1);
    }
    30% {
      transform: scale(1.07);
    }
    100% {
      transform: scale(1);
    }
  }
  .form__try {
    font-size: 1rem;
    margin: 0.24rem 0 0.2rem 0.15rem;
    color: var(--placeholder-color);
    cursor: pointer;
    text-decoration: underline;
    text-underline-offset: 2px;
    transition: color 0.2s;
    display: inline-block;
  }
  .form__try:hover {
    color: var(--button-text);
  }
  /* .icon-eye {
    width: 1.7rem;
    height: 1.7rem;
  } */

  .sr-only {
    position: absolute !important;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    border: 0;
  }
</style>
