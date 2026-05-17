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
    --input-error-bg: #fdf2f4;
    --input-error-border: #fbc7d0;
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
    /* Spacing scale – use for padding/margin/gap consistency */
    --space-1: 2px;
    --space-2: 6px;
    --space-3: 10px;
    --space-4: 14px;
    --space-5: 18px;
    --space-6: 22px;
    --font-family-body:
      'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI',
      sans-serif;
    --font-size-xs: 10px;
    --font-size-sm: 11px;
    --font-size-base: 13px;
    --font-size-md: 15px;
    --font-size-lg: 17px;
    --font-size-xl: 19px;
    --font-size-2xl: 22px;
    --font-weight-normal: 400;
    --font-weight-medium: 500;
    --font-weight-semibold: 600;
    --font-weight-bold: 700;
    font-family: var(--font-family-body);
    font-size: 14px;
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* Mobile - slightly reduced from base */
  @media (max-width: 767px) {
    :root {
      --font-size-xs: 10px;
      --font-size-sm: 11px;
      --font-size-base: 12px;
      --font-size-md: 14px;
      --font-size-lg: 16px;
      --font-size-xl: 18px;
      --font-size-2xl: 20px;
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
    padding: var(--space-4) var(--space-5);
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
    box-sizing: border-box;
  }
</style>
