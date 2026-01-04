<script lang="ts">
  import { ThemeService } from '$lib/services';
  import Form from '$lib/components/form/form.svelte';
  import InfoCollapse from '$lib/components/form/info-collapse.svelte';
  import { Footer, Head, Header } from '$lib/components';
  import { getState } from '$lib/state.svelte';

  const state = getState();
</script>

<svelte:head>
  <Head />
</svelte:head>

<main class="page" style={ThemeService.getThemeCssVars(state.theme)}>
  <Header />
  <div class="centered-viewport-flex">
    <div class="vertical-stack">
      <div class="scaled-ui">
        <Form />
        <InfoCollapse />
      </div>
    </div>
  </div>
  <Footer />
</main>

<style>
  :root {
    font-family: 'Inter', system-ui, sans-serif;
    font-size: 16px;
  }
  body {
    margin: 0;
  }
  .page {
    min-height: 100vh;
    width: 100vw;
    background: var(--background-gradient);
    color: var(--input-text);
    font-family: 'Inter', system-ui, sans-serif;
    position: relative;
    overflow-x: hidden;
  }
  .centered-viewport-flex {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100vw;
  }
  .vertical-stack {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100vw;
  }
  .scaled-ui {
    transform: scale(0.8);
    transform-origin: center center;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100vw;
    min-height: 70vh;
    position: relative;
  }
</style>
