<script lang="ts">
  import TopBar from './top-bar.svelte';
  import PwaInstallButton from './pwa-install-button.svelte';
  import AdaptiveLayout from './adaptive-layout.svelte';
  import { getState, setState } from '$lib/state.svelte';
  import { ThemeName } from '$lib/types/theme';
  import {
    randomPhraseForSuggestion,
    randomDescriptorForSuggestion,
  } from '$lib/utils/suggestion-generator';
  import { createInstance } from '@pwdci/sdk';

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
    onDocsClick?: () => void;
  }

  const appState = getState();
  const encryptionService = createInstance();

  let {
    phrase: initialPhrase = appState.phrase ?? '',
    descriptor: initialDescriptor = appState.descriptor ?? '',
    generatedPassword: _generatedPasswordProp = '',
    passwordLength: initialPasswordLength = appState.passwordLength ?? 16,
    useSpecialSymbols: _initialUseSpecialSymbols = appState.useSpecialSymbols ??
      true,
    randomizePasswordLength: initialRandomize =
      appState.randomizePasswordLength ?? true,
    onGenerate,
    onSuggestionClick,
    onPasswordLengthChange,
    onSpecialSymbolsChange,
    onRandomizePasswordLengthChange,
    onPhraseChange,
    onDescriptorChange,
    onDocsClick,
  }: Props = $props();

  let phrase = $state(initialPhrase);
  let descriptor = $state(initialDescriptor);
  let passwordLength = $state(initialPasswordLength);
  let useSpecialSymbols = $state(true);
  let randomizePasswordLength = $state(initialRandomize);
  let localGeneratedPassword = $state(appState.generatedPassword ?? '');

  let generationTimeout: ReturnType<typeof setTimeout> | null = null;
  let generationId = 0;

  function areInputsValid(): boolean {
    const phraseWords = phrase
      .trim()
      .split(/\s+/)
      .filter((w) => w.length > 0);
    const descriptorLength = descriptor.trim().length;
    return (
      phraseWords.length >= 3 &&
      phraseWords.length <= 40 &&
      descriptorLength >= 1 &&
      descriptorLength <= 40
    );
  }

  async function generatePassword() {
    const currentGenerationId = ++generationId;

    if (!areInputsValid()) {
      localGeneratedPassword = '';
      setState({ generatedPassword: '' });
      return;
    }

    try {
      const { password: generated } =
        await encryptionService.buildPasswordFromCreds(phrase, descriptor, {
          passwordLength,
          isPasswordLengthRandomized: randomizePasswordLength,
        });

      if (currentGenerationId !== generationId) return;

      localGeneratedPassword = generated;
      setState({ generatedPassword: localGeneratedPassword });
      onGenerate?.();
    } catch (error) {
      console.error('Failed to generate password:', error);
      localGeneratedPassword = '';
      setState({ generatedPassword: '' });
    }
  }

  function scheduleGeneratePassword() {
    if (generationTimeout) {
      clearTimeout(generationTimeout);
    }
    generationTimeout = setTimeout(() => {
      generatePassword();
    }, 200);
  }

  $effect(() => {
    setState({ useSpecialSymbols: true });
    scheduleGeneratePassword();

    return () => {
      if (generationTimeout) {
        clearTimeout(generationTimeout);
      }
    };
  });

  function handlePasswordLengthChange(length: number) {
    passwordLength = length;
    setState({ passwordLength: length });
    scheduleGeneratePassword();
    onPasswordLengthChange?.(length);
  }

  function handleSpecialSymbolsChange(_use: boolean) {
    useSpecialSymbols = true;
    setState({ useSpecialSymbols: true });
    scheduleGeneratePassword();
    onSpecialSymbolsChange?.(true);
  }

  function handleRandomizePasswordLengthChange(value: boolean) {
    randomizePasswordLength = value;
    setState({ randomizePasswordLength: value });
    scheduleGeneratePassword();
    onRandomizePasswordLengthChange?.(value);
  }

  function handleSuggestionClick(
    field: 'phrase' | 'descriptor',
    suggestionKey: string,
  ) {
    const value =
      field === 'phrase'
        ? randomPhraseForSuggestion(suggestionKey)
        : randomDescriptorForSuggestion(suggestionKey);
    if (field === 'phrase') {
      phrase = value;
      setState({ phrase: value });
      scheduleGeneratePassword();
      onPhraseChange?.(value);
    } else {
      descriptor = value;
      setState({ descriptor: value });
      scheduleGeneratePassword();
      onDescriptorChange?.(value);
    }
    onSuggestionClick?.(field, suggestionKey);
  }

  function handlePhraseChange(value: string) {
    phrase = value;
    setState({ phrase: value });
    scheduleGeneratePassword();
    onPhraseChange?.(value);
  }

  function handleDescriptorChange(value: string) {
    descriptor = value;
    setState({ descriptor: value });
    scheduleGeneratePassword();
    onDescriptorChange?.(value);
  }

  function getSystemPrefersDark(): boolean {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function getEffectiveTheme(): ThemeName.LIGHT | ThemeName.DARK {
    if (appState.theme === ThemeName.SYSTEM) {
      return getSystemPrefersDark() ? ThemeName.DARK : ThemeName.LIGHT;
    }
    return appState.theme as ThemeName.LIGHT | ThemeName.DARK;
  }

  function cycleTheme() {
    const next =
      appState.theme === ThemeName.SYSTEM
        ? ThemeName.LIGHT
        : appState.theme === ThemeName.LIGHT
          ? ThemeName.DARK
          : ThemeName.SYSTEM;
    setState({ theme: next });
    updateThemeVariables(getEffectiveTheme());
  }

  function updateThemeVariables(theme: ThemeName.LIGHT | ThemeName.DARK) {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    if (theme === ThemeName.DARK) {
      root.style.setProperty('--background', '#1e1e1e');
      root.style.setProperty('--foreground', '#cccccc');
      root.style.setProperty('--card', '#252526');
      root.style.setProperty('--card-foreground', '#cccccc');
      root.style.setProperty('--border', '#3e3e42');
      root.style.setProperty('--input', '#3c3c3c');
      root.style.setProperty('--muted', '#2d2d30');
      root.style.setProperty('--muted-foreground', '#858585');
      root.style.setProperty('--secondary', '#2a2d2e');
      root.style.setProperty('--secondary-foreground', '#cccccc');
      root.style.setProperty('--sidebar', '#252526');
      root.style.setProperty('--sidebar-foreground', '#cccccc');
      root.style.setProperty('--primary', '#0e639c');
      root.style.setProperty('--primary-foreground', '#ffffff');
      root.style.setProperty('--accent', '#7eb87e');
      root.style.setProperty('--accent-foreground', '#0f1724');
      root.style.setProperty('--destructive-foreground', '#f48771');
      root.style.setProperty('--input-error-bg', '#2d2829');
      root.style.setProperty('--input-error-border', '#4a4042');
    } else {
      root.style.setProperty('--background', '#fbfeff');
      root.style.setProperty('--foreground', '#0f1724');
      root.style.setProperty('--card', '#ffffff');
      root.style.setProperty('--card-foreground', '#0f1724');
      root.style.setProperty('--border', '#00000014');
      root.style.setProperty('--input', '#ffffff');
      root.style.setProperty('--muted', '#f3f4f6');
      root.style.setProperty('--muted-foreground', '#6b7280');
      root.style.setProperty('--secondary', '#e6fff6');
      root.style.setProperty('--secondary-foreground', '#065f46');
      root.style.setProperty('--sidebar', '#f8fbfb');
      root.style.setProperty('--sidebar-foreground', '#0f1724');
      root.style.setProperty('--primary', '#00A67E');
      root.style.setProperty('--primary-foreground', '#ffffff');
      root.style.setProperty('--accent', '#FFD166');
      root.style.setProperty('--accent-foreground', '#000000');
      root.style.setProperty('--input-error-bg', '#fdf2f4');
      root.style.setProperty('--input-error-border', '#fbc7d0');
    }
  }

  $effect(() => {
    const effective = getEffectiveTheme();
    updateThemeVariables(effective);
  });

  $effect(() => {
    if (appState.theme !== ThemeName.SYSTEM) return;
    if (typeof window === 'undefined') return;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => updateThemeVariables(getEffectiveTheme());
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  });

  const themeLabel = $derived(
    appState.theme === ThemeName.SYSTEM
      ? 'System'
      : appState.theme === ThemeName.DARK
        ? 'Dark'
        : 'Light',
  );
</script>

<TopBar
  showThemeToggle={true}
  {themeLabel}
  onThemeToggle={cycleTheme}
  {onDocsClick}
>
  <PwaInstallButton slot="pwa" onInstall={() => console.log('Install PWA')} />
</TopBar>

<AdaptiveLayout
  {phrase}
  {descriptor}
  generatedPassword={localGeneratedPassword}
  {passwordLength}
  useSpecialSymbols={true}
  {randomizePasswordLength}
  {onGenerate}
  onSuggestionClick={handleSuggestionClick}
  onPasswordLengthChange={handlePasswordLengthChange}
  onSpecialSymbolsChange={handleSpecialSymbolsChange}
  onRandomizePasswordLengthChange={handleRandomizePasswordLengthChange}
  onPhraseChange={handlePhraseChange}
  onDescriptorChange={handleDescriptorChange}
/>
