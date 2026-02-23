<script lang="ts">
  import TopBar from './top-bar.svelte';
  import PwaInstallButton from './pwa-install-button.svelte';
  import AdaptiveLayout from './adaptive-layout.svelte';
  import { getState, setState } from '$lib/state.svelte';
  import { ThemeName } from '$lib/types/theme';
  import { EncryptionServiceV1 } from '../../../../sdk/src/v1/encryption.service';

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
    onDocsClick?: () => void;
  }

  const appState = getState();
  const encryptionService = new EncryptionServiceV1();

  let {
    phrase: initialPhrase = '',
    descriptor: initialDescriptor = '',
    generatedPassword = 'mMlp!24_INST',
    passwordLength: initialPasswordLength = appState.passwordLength ?? 14,
    useSpecialSymbols: initialUseSpecialSymbols = appState.useSpecialSymbols ?? true,
    onGenerate,
    onSuggestionClick,
    onPasswordLengthChange,
    onSpecialSymbolsChange,
    onPhraseChange,
    onDescriptorChange,
    onDocsClick
  }: Props = $props();

  // Use state for inputs so they trigger reactive updates
  let phrase = $state(initialPhrase);
  let descriptor = $state(initialDescriptor);
  let passwordLength = $state(initialPasswordLength);
  let useSpecialSymbols = $state(initialUseSpecialSymbols);
  let localGeneratedPassword = $state(generatedPassword);

  let generationTimeout: ReturnType<typeof setTimeout> | null = null;

  async function generatePassword() {
    if (!phrase.trim() || !descriptor.trim()) {
      localGeneratedPassword = '';
      return;
    }

    try {
      // Use getPasswordFromCreds directly to generate password
      const generated = await encryptionService.getPasswordFromCreds(phrase, descriptor);
      
      // Adjust length to match user's setting
      if (generated.length >= passwordLength) {
        // Truncate if longer than desired
        localGeneratedPassword = generated.substring(0, passwordLength);
      } else {
        // If generated password is shorter, extend it deterministically
        let extendedPassword = generated;
        let counter = 1;
        while (extendedPassword.length < passwordLength && counter < 100) {
          // Generate additional material by appending counter to phrase
          const additional = await encryptionService.getPasswordFromCreds(
            phrase + counter.toString(),
            descriptor
          );
          extendedPassword += additional;
          counter++;
        }
        localGeneratedPassword = extendedPassword.substring(0, passwordLength);
      }
      onGenerate?.();
    } catch (error) {
      console.error('Failed to generate password:', error);
      localGeneratedPassword = '';
    }
  }

  // Reactive password generation - updates as user types
  $effect(() => {
    // Clear any pending generation
    if (generationTimeout) {
      clearTimeout(generationTimeout);
    }

    // Debounce to avoid too many generations while typing
    generationTimeout = setTimeout(() => {
      generatePassword();
    }, 200); // 200ms debounce for smoother updates

    return () => {
      if (generationTimeout) {
        clearTimeout(generationTimeout);
      }
    };
  });

  function handlePasswordLengthChange(length: number) {
    passwordLength = length;
    setState({ passwordLength: length });
    onPasswordLengthChange?.(length);
  }

  function handleSpecialSymbolsChange(use: boolean) {
    useSpecialSymbols = use;
    setState({ useSpecialSymbols: use });
    onSpecialSymbolsChange?.(use);
  }

  function handlePhraseChange(value: string) {
    phrase = value;
    onPhraseChange?.(value);
  }

  function handleDescriptorChange(value: string) {
    descriptor = value;
    onDescriptorChange?.(value);
  }

  function toggleTheme() {
    const newTheme = appState.theme === ThemeName.LIGHT ? ThemeName.DARK : ThemeName.LIGHT;
    setState({ theme: newTheme });
    updateThemeVariables(newTheme);
  }

  function updateThemeVariables(theme: ThemeName) {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    if (theme === ThemeName.DARK) {
      // VS Code-like neutral dark theme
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
      root.style.setProperty('--accent', '#007acc');
      root.style.setProperty('--accent-foreground', '#ffffff');
      root.style.setProperty('--destructive-foreground', '#f48771');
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
    }
  }

  $effect(() => {
    updateThemeVariables(appState.theme);
  });
</script>

<TopBar
  showThemeToggle={true}
  themeLabel={appState.theme === ThemeName.DARK ? 'Dark' : 'Light'}
  onThemeToggle={toggleTheme}
  onDocsClick={onDocsClick}
>
  <PwaInstallButton slot="pwa" onInstall={() => console.log('Install PWA')} />
</TopBar>

<AdaptiveLayout
  phrase={phrase}
  descriptor={descriptor}
  generatedPassword={localGeneratedPassword || generatedPassword}
  {passwordLength}
  {useSpecialSymbols}
  onGenerate={onGenerate}
  onSuggestionClick={onSuggestionClick}
  onPasswordLengthChange={handlePasswordLengthChange}
  onSpecialSymbolsChange={handleSpecialSymbolsChange}
  onPhraseChange={handlePhraseChange}
  onDescriptorChange={handleDescriptorChange}
/>


