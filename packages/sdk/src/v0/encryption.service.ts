import type { EncryptionService, Password, PasswordConfig } from '../interfaces.ts';

export class EncryptionServiceV0 implements EncryptionService {
  private PASS_LENGTH = 24;

  private async getHexHash(message: string) {
    const msgUint8 = new TextEncoder().encode(message);
    const hashBuffer = await window.crypto.subtle.digest('SHA-256', msgUint8);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    return hashHex;
  }

  private encodeHash(string: string) {
    return btoa(string).substring(0, this.PASS_LENGTH);
  }

  public async getCryptoApiStatus() {
    const testValue = await this.getHexHash('abc');
    return (
      testValue ===
      'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'
    );
  }

  public async buildPasswordFromCreds(
    secretPhrase: string,
    descriptor: string,
    _config?: PasswordConfig,
  ): Promise<Password> {
    if (secretPhrase && descriptor) {
      const combinedText = `${secretPhrase}${descriptor}`.trim();
      const hash = await this.getHexHash(combinedText);
      const password = this.encodeHash(hash);
      return {
        password,
        passwordFull: password,
        hash: new ArrayBuffer(),
        uintHash: new Uint8Array(new ArrayBuffer()),
        hexStringHash: Array.of(''),
      };
    }
    throw new Error("secretPhrase or/and descriptor aren't provided");
  }

  public async getRandomartFromCreds(
    secretPhrase: string,
    descriptor: string,
    _config?: PasswordConfig,
  ): Promise<string> {
    return '';
  }
}
