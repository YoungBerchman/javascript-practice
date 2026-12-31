console.clear();
// HIGHER ORDER METHOD:map,filter,find,reduce.
// A higher-order method is a method that takes a function as input and runs it on every items.

// Map:change every item,get a new array

let nums = [1, 2, 3];
let doubled = nums.map((el) => el * 2);
console.log(doubled);
console.log(nums); // unchanged

let names = ["ada", "bola"];
let upper = names.map((name) => name.toUpperCase());
console.log(upper);
console.log(names);

nums.map(function (n) {
  return n * 2;
});
console.log(doubled);

// Filter:Keep only the items that pass a test
let scores = [40, 75, 90, 55, 100];
let passed = scores.filter((el) => el > 60);
console.log(passed);
// console.log(scores); // unchanged

// Find:Get the first item that passes a test
let first = scores.find((score) => score > 60);
console.log(first);

// chaining
let result = scores.filter((score) => score > 60).map((score) => score + 5);
console.log(result);

let nums1 = [5, 10, 15, 20, 25];
let mul = nums1
  .map((el) => el * 3)
  .filter((el) => el > 12)
  .filter((el) => el % 2 === 0)
  .find((el) => el > 12);
console.log(mul);
console.log(nums1);

// REDUCE: squash the whole array into one value
let red = [10, 20, 30];
let red1 = red.reduce((sum, n) => sum + n, 0);
console.log(red1);
// sum is the running answer called the accumulator,it starts at 0 while the "n" is the current item,whatever the functions returns become sum for the next step.
