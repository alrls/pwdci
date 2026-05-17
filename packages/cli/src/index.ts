import * as readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

// eslint-disable-next-line import/no-unresolved
import { createInstance } from '@pwdci/sdk';

const instance = createInstance({ version: 1 });

const rl = readline.createInterface({
  input: stdin,
  output: stdout,
  terminal: false,
});

const main = async () => {
  const phrase = await rl.question('Secret phrase: ');
  const descriptor = await rl.question('Descriptor: ');

  if (phrase && descriptor) {
    const password = await instance.buildPasswordFromCreds(phrase, descriptor);
    console.info(`${password.password}`);
    console.info(`${password.passwordFull}`);
    // console.info(password.hash);
    console.info(`<${password.hexStringHash.join(' ')}>`);

    const randomart = await instance.getRandomartFromCreds(phrase, descriptor);
    console.log(`\n${randomart}`);
    rl.close();
  } else {
    main();
  }
};

main();
