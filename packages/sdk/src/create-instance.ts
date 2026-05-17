import type { Config, EncryptionService } from './interfaces.ts';

import { EncryptionServiceV0 } from './v0/encryption.service.ts';
import { EncryptionServiceV1 } from './v1/encryption.service.ts';

export const createInstance = (config: Config = {}): EncryptionService => {
  switch (config.version) {
    case 0:
      return new EncryptionServiceV0();
    case 1:
      return new EncryptionServiceV1(config);
    default:
      return new EncryptionServiceV1(config);
  }
};
