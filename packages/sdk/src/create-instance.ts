import { EncryptionServiceV1 } from './v1/encryption.service';
import { EncryptionServiceV0 } from './v0/encryption.service';

export const createInstance = ({ version }) => {
  switch (version) {
    case 0:
      return new EncryptionServiceV0();
    case 1:
      return new EncryptionServiceV1();
    default:
      return new EncryptionServiceV1();
  }
};
