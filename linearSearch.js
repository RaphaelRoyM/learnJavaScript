const prompt = require('prompt-sync')();
let size = Number(prompt("Enter the size of the array:"));
let arr = [];
for (let i = 0; i < size; i++) {
  arr.push(Number(prompt(`Enter element ${i + 1}:`)));
}
let target = Number(prompt("Enter the number to be search for:"));
  
let resultIndex = linearSearch(arr, target);
if (resultIndex !== -1) {
  console.log(`Element found at index: ${resultIndex}`);
} else {
  console.log("Element not found");
}

function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }
  return -1;
}