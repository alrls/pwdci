enum LocalStorageKeys {
  STATE_KEY = 'pwdci_state',
}

export class LocalStorageService {
  public static getItem(key: string): string | null {
    return localStorage.getItem(key);
  }

  public static setItem(key: string, value: string): void {
    localStorage.setItem(key, value);
  }

  public static getStateItem(): unknown | null {
    try {
      const stringState = localStorage.getItem(LocalStorageKeys.STATE_KEY);
      return stringState ? JSON.parse(stringState) : null;
    } catch {
      return null;
    }
  }

  public static setStateItem(value: unknown): void {
    const stringState = JSON.stringify(value);
    localStorage.setItem(LocalStorageKeys.STATE_KEY, stringState);
  }
}
