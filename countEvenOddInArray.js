const prompt = require('prompt-sync')();

let size = Number(prompt("Enter the size of the array:"));

let arr = [];
inputArray(size);
let evenCount = 0;
let oddCount = 0;
countEvenOdd();

console.log(`Even numbers: ${evenCount}`);
console.log(`Odd numbers: ${oddCount}`);

function inputArray(size) {
  for (let i = 0; i < size; i++) {
    arr.push(Number(prompt(`Enter element ${i + 1}:`)));
  }
}

function countEvenOdd() {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      evenCount++;
    } else {
      oddCount++;
    }
  }
}