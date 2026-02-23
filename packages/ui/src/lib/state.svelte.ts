import { LocalStorageService } from './services/local-storage.service';
import { ThemeName } from './types/theme';
import { Version } from './types/version';

interface State {
  version: Version;
  theme: ThemeName;
  passwordLength?: number;
  useSpecialSymbols?: boolean;
}

const defaultState: State = {
  version: Version.V0,
  theme: ThemeName.LIGHT,
  passwordLength: 14,
  useSpecialSymbols: true,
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
