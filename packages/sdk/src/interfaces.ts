export interface Config {
  algorithm?: AlgorithmIdentifier;
  version?: 0 | 1;
}

export interface Password {
  password: string;
  passwordFull: string;
  hash: ArrayBuffer;
  uintHash: Uint8Array<ArrayBuffer>;
  hexStringHash: string[];
}

export interface PasswordConfig {
  passwordLength?: number;
  isPasswordLengthRandomized?: boolean;
  maxPasswordLength?: number;
}

export interface EncryptionService {
  getCryptoApiStatus(): Promise<boolean>;
  buildPasswordFromCreds(
    phrase: string,
    descriptor: string,
    config?: PasswordConfig,
  ): Promise<Password>;
  getRandomartFromCreds(
    phrase: string,
    descriptor: string,
    config?: PasswordConfig,
  ): Promise<string>;
}
