import { LocalStorageService } from './services/local-storage.service';
import { ThemeName } from './types/theme';
import { Version } from './types/version';

interface State {
  version: Version;
  theme: ThemeName;
  phrase?: string;
  descriptor?: string;
  passwordLength?: number;
  useSpecialSymbols?: boolean;
  randomizePasswordLength?: boolean;
  generatedPassword?: string;
}

const defaultState: State = {
  version: Version.V0,
  theme: ThemeName.SYSTEM,
  phrase: '',
  descriptor: '',
  passwordLength: 16,
  useSpecialSymbols: true,
  randomizePasswordLength: true,
  generatedPassword: '',
} as const;

const lsState = LocalStorageService.getStateItem() || {};

let state = $state<State>(Object.assign(defaultState, lsState));

export function getState() {
  return state;
}

export function setState(newState: Partial<State>) {
  state = Object.assign(state, newState);
  LocalStorageService.setStateItem(state);
}
