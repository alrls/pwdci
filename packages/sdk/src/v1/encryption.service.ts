import basex from 'base-x';

import type { IEncryptionService } from '../types';
import { ALPHABET } from './alphabet';

export class EncryptionServiceV1 implements IEncryptionService {
  private readonly MIN_PASS_LENGTH = 16;
  private readonly PASS_LENGTH_VAR = 8;

  private async getHash(message: string) {
    const messageUint8 = new TextEncoder().encode(message);
    const messageHash = await window.crypto.subtle.digest(
      'SHA-256',
      messageUint8,
    );
    return new Uint8Array(messageHash);
  }

  private toHex(hash: Uint8Array<ArrayBuffer>): string {
    const hashHex = Array.from(hash)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    return hashHex;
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

  public async getPasswordFromCreds(secretPhrase: string, descriptor: string) {
    if (!secretPhrase || !descriptor) {
      throw new Error("secretPhrase or/and descriptor aren't provided");
    }

    secretPhrase = secretPhrase.trim();
    descriptor = descriptor.trim();

    const phraseHash = await this.getHash(secretPhrase);
    const compoundHash = await this.getHash(`${phraseHash}${descriptor}`);
    const compoundHashBaseX = this.toBaseX(compoundHash);

    const [modulus] = Array.from(compoundHash);
    const passwordLength =
      (modulus % this.PASS_LENGTH_VAR) + this.MIN_PASS_LENGTH;
    return compoundHashBaseX.substring(0, passwordLength);
  }

  // getBiometricAuthApiStatus() {
  //   return true;
  // }

  // fetchPhraseByBiometricAuth() {
  //   return '';
  // };
}
