<script lang="ts">
  import { onMount, tick } from 'svelte';

  let infoContent: any;
  let infoContentHeight = 0;
  let isAnimating = false;

  const MOBILE_BREAKPOINT = 900;

  let isInfoCollapseOpen = true;

  function setInfoOpenDefault() {
    if (window.innerWidth <= MOBILE_BREAKPOINT) {
      isInfoCollapseOpen = false;
    } else {
      isInfoCollapseOpen = true;
    }
  }

  function getContentHeight() {
    return infoContent ? infoContent.scrollHeight : 0;
  }

  async function handleInfoToggle(e: any) {
    isInfoCollapseOpen = e?.target?.open;
    isAnimating = true;
    await tick();
    infoContentHeight = getContentHeight();
    setTimeout(() => (isAnimating = false), 350);
  }

  $: if (isInfoCollapseOpen && infoContent) {
    infoContentHeight = getContentHeight();
  }

  onMount(() => {
    setInfoOpenDefault();
    window.addEventListener('resize', setInfoOpenDefault);
    return () => window.removeEventListener('resize', setInfoOpenDefault);
  });
</script>

<details
  class="info"
  bind:open={isInfoCollapseOpen}
  on:toggle={handleInfoToggle}
>
  <summary class="info__summary">
    Pwdci: Zero-Trust Security &amp; Privacy
    <svg
      class="chevron"
      width="1em"
      height="1em"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <polyline points="6 8 10 12 14 8" />
    </svg>
  </summary>
  <div
    class="info__content {isInfoCollapseOpen ? 'open' : 'closed'}"
    bind:this={infoContent}
    style="max-height: {isInfoCollapseOpen || isAnimating
      ? infoContentHeight + 'px'
      : '0px'}; opacity: {isInfoCollapseOpen ? 1 : 0};"
    aria-hidden={!isInfoCollapseOpen}
  >
    <p>
      <b>Pwdci</b> operates on a zero-trust policy by default. Your passwords
      are never transmitted to third-party services, nor are they stored on our
      servers or anywhere in between. Passwords are generated locally using the
      SHA256 hash function, based solely on your secret phrase and descriptor.<br
      /><br />
      The same combination of secret phrase and descriptor will always produce the
      same password. A built-in copy button allows you to securely copy your password,
      minimizing the risk of exposure to nearby individuals or screen recording software.<br
      /><br />
      Neither your secret phrase nor your descriptor is ever stored. We do not use
      cookies, and no analytics or metrics are sent from the frontend.
    </p>
  </div>
</details>

<style>
  .info {
    width: 100%;
    max-width: 860px;
    box-sizing: border-box;
    margin-left: auto;
    margin-right: auto;
  }

  .info {
    background: rgba(255, 255, 255, 0.02);
    border-radius: 1rem;
    padding: 1rem 2.2rem;
    color: var(--placeholder-color);
    font-size: 1.03rem;
    line-height: 1.63;
    box-shadow: none;
    margin-top: 0rem;
    position: relative;
    overflow: hidden;
    transition: box-shadow 0.2s;
  }
  .info__summary {
    font-weight: 600;
    font-size: 1.07rem;
    color: var(--input-text);
    cursor: pointer;
    margin-bottom: 0.4rem;
    list-style: none;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    user-select: none;
    outline: none;
    border: none;
  }
  .info__summary::-webkit-details-marker {
    display: none;
  }
  .chevron {
    display: inline-block;
    transition: transform 0.22s cubic-bezier(0.7, 0.3, 0.2, 1.1);
    font-size: 1.18em;
    margin-left: 0.25em;
    color: var(--placeholder-color);
    transform: rotate(0deg);
    width: 1.2em;
    height: 1.2em;
    vertical-align: middle;
  }
  .info[open] .chevron {
    transform: rotate(180deg);
  }
  /* Collapse animation for info content */
  .info__content {
    transition:
      max-height 0.36s cubic-bezier(0.7, 0.3, 0.2, 1.1),
      opacity 0.33s cubic-bezier(0.7, 0.3, 0.2, 1.1);
    overflow: hidden;
    opacity: 1;
    max-height: 600px;
    will-change: max-height, opacity;
  }
  .info__content.closed {
    opacity: 0;
    max-height: 0 !important;
    padding: 0 !important;
    pointer-events: none;
  }
  .info__content.open {
    opacity: 1;
  }

  @media (max-width: 900px) {
    .info {
      max-width: 99vw;
      padding: 0.6rem !important;
    }
  }
</style>
