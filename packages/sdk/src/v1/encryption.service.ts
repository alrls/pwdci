/// <reference path="../randomart.d.ts" />

import basex from 'base-x';
import randomart from '@frostoven/randomart';

import type {
  Config,
  EncryptionService,
  Password,
  PasswordConfig,
} from '../interfaces.ts';
import { ALPHABET } from './alphabet.ts';

const DEFAULT_ALGORITHM = 'SHA-256';
const DEFAULT_PASSWORD_LENGTH = 16;

export class EncryptionServiceV1 implements EncryptionService {
  private algorithm: AlgorithmIdentifier;
  private cryptoApi: Crypto;

  constructor(config: Config = {}) {
    this.algorithm = config.algorithm || DEFAULT_ALGORITHM;
    this.cryptoApi =
      typeof window !== 'undefined' ? window.crypto : global.crypto;
  }

  private async getHash(message: string): Promise<ArrayBuffer> {
    const encodedMessage = new TextEncoder().encode(message);
    return this.cryptoApi.subtle.digest(this.algorithm, encodedMessage);
  }

  private toBaseX(hash: Uint8Array<ArrayBuffer>): string {
    return basex(ALPHABET).encode(hash);
  }

  public async getCryptoApiStatus() {
    try {
      return true;
    } catch {
      return false;
    }
  }

  public async buildPasswordFromCreds(
    secretPhrase: string,
    descriptor: string,
    config: PasswordConfig = {},
  ): Promise<Password> {
    if (!secretPhrase || !descriptor) {
      throw new Error("secretPhrase or/and descriptor aren't provided");
    }

    const passwordLength = config.passwordLength ?? DEFAULT_PASSWORD_LENGTH;
    const isPasswordLengthRandomized =
      config.isPasswordLengthRandomized ?? true;

    secretPhrase = secretPhrase.trim();
    descriptor = descriptor.trim();

    const hexHash = await this.getHash(`${secretPhrase}${descriptor}`);
    const uintHash = new Uint8Array(hexHash);
    const passwordFull = this.toBaseX(uintHash);

    const [modulus] = Array.from(uintHash);
    const passwordLengthRandomized = passwordLength + (modulus % 5);
    const passwordShort = passwordFull.substring(
      0,
      isPasswordLengthRandomized
        ? passwordLengthRandomized
        : passwordLength,
    );

    return {
      password: passwordShort,
      passwordFull,
      hash: hexHash,
      uintHash,
      hexStringHash: Array.from(uintHash).map((n) =>
        Number(n).toString(16).padStart(2, '0'),
      ),
    };
  }

  public async getRandomartFromCreds(
    secretPhrase: string,
    descriptor: string,
    _config?: PasswordConfig,
  ): Promise<string> {
    const password = await this.buildPasswordFromCreds(
      secretPhrase,
      descriptor,
    );
    const art = randomart(
      password.uintHash as Buffer<ArrayBufferLike>,
    ) as string;
    return art;
  }
}
