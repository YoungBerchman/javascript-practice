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
// console.clear();
let arr1 = ["bread", "plantain", "egg", "chicken", "jollof", "ankara"];
arr1.pop();
console.log(arr1);
//
arr1.shift();
console.log(arr1);
console.log(arr1.length);

// LOOP IN A ARRAY
let fruits1 = ["banana", "pawpaw", "mango", "orange"];

for (let i = 0; i < fruits1.length; i++) {
  console.log(i, fruits1[i]);
}
// i is the box number,i<fruits1.length means keep going until the shelf ends,fruits1[i] means open box number
for (let fruits of fruits1) {
  console.log("1", fruits);
}

fruits1.forEach((fruits, index) => {
  console.log(index, fruits);
});

let nums = [5, 10, 15];
let total = 0;

for (let n of nums) {
  total += n;
}
console.log(total);

//
let scores = [40, 75, 90, 55, 100];
let add = 0;
for (let i = 0; i < scores.length; i++) {
  console.log(i, scores[i]);
}

for (let score of scores) {
  add += score;
}
console.log(add);

scores.forEach((score, index) => {
  if (scores > 60) {
    console.log(index, score);
  }
});

// SEARCHING AND CUTTING

// includes
let things = ["plate", "cup", "spoon", "fork", "jug"];
// things.includes("jug");
console.log(things.includes("jug"));

// indexOf
console.log(things.indexOf("fork"));
console.log(things.indexOf("pear"));

if (things.includes("fork")) {
  console.log("we have fork");
} else {
  console.log("we don't have fork");
}

// Cut
// SLICE:It does not change the original,the original stays the same
let nums1 = [10, 20, 30, 40, 50, 60];
let part = nums1.slice(1, 3);
console.log(part);
console.log(nums1);

// SPLICE:It changes the original
// splice(start,howManyToRemove,itemsToAdd)
let nums2 = [20, 43, 54, 434, 34, 78, 58, 22];
nums2.splice(3, 1, 78);
nums2.splice(3, 2, "A");
nums2.splice(3, 1);
console.log(nums2);
// Note: slice is like slicing bread to look at a piece:the loaf stays whole.
// splice is cutting the loaf itself:the loaf changes.

let join = [10, 20, 30, 40, 50];
let pri = join.includes(30);
console.log(pri);
let pri1 = join.indexOf(50);
console.log(pri1);
console.log(join.slice(1, 4));
console.log(join.splice(2, 1));
console.log(join);
