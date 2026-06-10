const prompt = require('prompt-sync')();
let size = Number(prompt("Enter the size of the array:"));

let arr = [];
inputArray(size);
let sum = 0;
sum = calculateSum();
console.log(`The sum of the array elements is: ${sum}`);

function inputArray(size) {
  for (let i = 0; i < size; i++) {
    arr.push(Number(prompt(`Enter element ${i + 1}:`)));
  }
}

function calculateSum() {
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }
  return total;
}