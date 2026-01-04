export interface IEncryptionService {
  getCryptoApiStatus(): Promise<boolean>;
  getPasswordFromCreds(phrase: string, descriptor: string): Promise<string>;
}
