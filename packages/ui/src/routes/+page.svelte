<script lang="ts">
  import { Head } from '$lib/components';
  import { PasswordPhraseGenerator } from '$lib/components';
</script>

<svelte:head>
  <Head />
</svelte:head>

<main class="page">
  <PasswordPhraseGenerator />
</main>

<style>
  :root {
    --background: #fbfeff;
    --foreground: #0f1724;
    --border: #00000014;
    --input: #ffffff;
    --primary: #10b981;
    --primary-foreground: #ffffff;
    --secondary: #e6fff6;
    --secondary-foreground: #065f46;
    --muted: #f3f4f6;
    --muted-foreground: #6b7280;
    --success: #d1fae5;
    --success-foreground: #065f46;
    --accent: #06b6d4;
    --accent-foreground: #04263a;
    --destructive: #fee2e2;
    --destructive-foreground: #7f1d1d;
    --warning: #fef3c7;
    --warning-foreground: #92400e;
    --card: #ffffff;
    --card-foreground: #0f1724;
    --sidebar: #f8fbfb;
    --sidebar-foreground: #0f1724;
    --sidebar-primary: #10b981;
    --sidebar-primary-foreground: #ffffff;
    --radius-sm: 4px;
    --radius-md: 6px;
    --radius-lg: 8px;
    --radius-xl: 12px;
    --font-family-body: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    --font-size-xs: 11px;
    --font-size-sm: 12px;
    --font-size-base: 14px;
    --font-size-md: 16px;
    --font-size-lg: 18px;
    --font-size-xl: 20px;
    --font-size-2xl: 24px;
    --font-weight-normal: 400;
    --font-weight-medium: 500;
    --font-weight-semibold: 600;
    --font-weight-bold: 700;
    font-family: var(--font-family-body);
    font-size: 16px;
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* Mobile - larger font sizes */
  @media (max-width: 767px) {
    :root {
      --font-size-xs: 13px;
      --font-size-sm: 15px;
      --font-size-base: 17px;
      --font-size-md: 19px;
      --font-size-lg: 21px;
      --font-size-xl: 26px;
      --font-size-2xl: 30px;
    }
  }

  * {
    box-sizing: border-box;
  }

  html,
  body {
    margin: 0;
    padding: 0;
    width: 100%;
    max-width: 100vw;
    overflow-x: hidden;
  }

  body {
    background-color: var(--background);
    color: var(--foreground);
  }

  .page {
    min-height: 100vh;
    width: 100%;
    max-width: 100vw;
    background-color: var(--background);
    color: var(--foreground);
    font-family: var(--font-family-body);
    position: relative;
    overflow-x: hidden;
    padding: 20px 24px 24px 24px;
    display: flex;
    flex-direction: column;
    gap: 20px;
    box-sizing: border-box;
  }
</style>
