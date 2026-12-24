console.log("App running...");
// 1 Average of two numbers
function average(a, b) {
  return (a + b) / 2;
}
console.log(average(4, 8));
// 2 Returns True/False if it's even
function isEven(num) {
  if (num % 2 === 0) {
    return true;
  } else {
    return false;
  }
}
console.log(isEven(10));
console.log(isEven(11));
console.log(isEven(14));
console.log(isEven(21));

// 3
function lastletter(word) {
  return word[word.length - 1];
}
console.log(lastletter("praise"));

// 4
function smallest(a, b, c) {
  if (a <= b && a <= c) {
    return a;
  } else if (b <= c) {
    return b;
  } else {
    return c;
  }
}
console.log("4.", smallest(300, 280, 1500));
console.log("4.", smallest(20, 120, 200));

// 5
function grade(score) {
  if (score >= 50) {
    return "pass";
  } else {
    return "fail";
  }
}
console.log(grade(49));

// 6
function greeting(name = "friend") {
  console.log("Hello", name);
}
greeting();
greeting("Berchman");

// 7a
const average1 = (a, b) => (a + b) / 2;

// 7b
const isEven1 = (num) => num % 2 === 0;

// 8

function square1(num) {
  return num * num;
}
function squareOfSmallest(a, b, c) {
  return square1(smallest(a, b, c));
}
console.log(squareOfSmallest(5, 2, 9));
console.log(squareOfSmallest(9, 2, 1));
console.log(squareOfSmallest(23, 10, 5));
console.log(squareOfSmallest(12, 100, 501));
