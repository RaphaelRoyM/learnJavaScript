const prompt = require('prompt-sync')();
let num1 = Number(prompt("Enter a number: "));

if (isArmstrong(num1)) {
  console.log(`${num1} is an Armstrong number.`);
} else {
  console.log(`${num1} is not an Armstrong number.`);
}
function isArmstrong(num) {
  let sum = 0;
  let temp = num;
  while (temp > 0) {
    let rem = temp % 10;
    sum += rem ** 3;
    temp = parseInt(temp / 10);
  }
  return sum === num;
}