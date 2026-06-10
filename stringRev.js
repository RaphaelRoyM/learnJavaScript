
const fs = require('fs');
const readline = require('readline');

function reverseString1(str1) {
  let str2 = "";
  for (let i = str1.length - 1; i >= 0; i--) {
    str2 += str1[i];
  }
  return str2;
}

function reverseString2(str1) {
  // alternative implementation using built-in methods
  return str1.split('').reverse().join('');
}

function printReversed(input) {
  console.log('reversed string (method1): ' + reverseString1(input));
  console.log('reversed string (method2): ' + reverseString2(input));
}

function main() {
  const piped = fs.readFileSync(0, 'utf8').toString().trim();
  if (piped.length > 0) {
    printReversed(piped);
    return;
  }

}

main();