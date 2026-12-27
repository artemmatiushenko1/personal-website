// Prints a random certificate code, such as K7M4-Q2XP
const { randomInt } = require('crypto');

// No 0, O, 1, I or L, which are easy to mix up
const ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';

const part = () =>
  Array.from({ length: 4 }, () => ALPHABET[randomInt(ALPHABET.length)]).join('');

console.log(`${part()}-${part()}`);
