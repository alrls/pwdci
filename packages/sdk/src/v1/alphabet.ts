/* eslint-disable @typescript-eslint/no-unused-vars */
const UPPERCASE_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE_LETTERS = 'abcdefghijklmnopqrstuvwxyz';
const DIGITS = '0123456789';

// https://owasp.org/www-community/password-special-characters
const OWASP_SPECIAL_CHARACTERS = '!"#$%&\'()*+,-./:;<=>?@[\\]^_`{|}~';

// https://docs.oracle.com/cd/E11223_01/doc.910/e11197/app_special_char.htm#MCMAD416
const ORACLE_SPECIAL_CHARACTERS = "@%+\\/'!#$^?:.(){}[]~`-_.";

/**
 * IBM ZOS password special characters
 * https://www.ibm.com/docs/en/zos/3.2.0?topic=setup-allowing-special-characters-in-passwords-password-option
 *
 * 4B	.
 * 4C	<
 * 4E	+
 * 4F	|
 * 50	&
 * 5A	!
 * 5C	*
 * 60	-
 * 6C	%
 * 6D	_
 * 6E	>
 * 6F	?
 * 7A	:
 * 7E	=
 */
const IBM_ZOS_SPECIAL_CHARACTERS = '.<+|&!*-%_>?:=';

export const ALPHABET = `${UPPERCASE_LETTERS}${LOWERCASE_LETTERS}${DIGITS}${IBM_ZOS_SPECIAL_CHARACTERS}`;
