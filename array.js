// lesson 1: Create,read and change
let fruits = ["apple", "banana", "mango"];
console.log(fruits[2]);
console.log(fruits[fruits.length - 1]);
fruits[1] = "pawpaw";
console.log(fruits);
// An array can hold any type of values, even mixed.
let mix = ["praise", 20, true];
console.log(mix);

let arr = ["plantain", "egg", "chicken", "jollof"];
console.log(arr[0]);
console.log(arr[arr.length - 1]);
console.log(arr.length);
arr[1] = "pizza";
console.log(arr);

// lesson 2: Add and remove items push,pop,unshift,shift
// push

let foods = ["rice", "beans"];
foods.push("yam");
console.log(foods);

// pop
foods.pop();
console.log(foods);

// unshift
foods.unshift("plaintain");
console.log(foods);

// shift
foods.shift();
console.log(foods);

// Note: pop and shift also hand you the item that left
// this method change the original array,they don't make a copy.
