const uppercaseLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const lowercaseLetters = 'abcdefghijklmnopqrstuvwxyz';
const digits = '0123456789';

// https://owasp.org/www-community/password-special-characters
const specialSymbols = '!"#$%&\'()*+,-./:;<=>?@[\\]^_`{|}~';

// https://owasp.org/www-community/password-special-characters
// https://docs.oracle.com/cd/E11223_01/doc.910/e11197/app_special_char.htm#MCMAD416
// https://www.diwebsity.com/2019/08/10/password-security-standards/

export const ALPHABET = `${uppercaseLetters}${lowercaseLetters}${digits}${specialSymbols}`;
