let n = 16;

// Even or Odd
if (n % 2 === 0) {
    console.log("Even number");
} else {
    console.log("Odd number");
}

// Positive / Negative / Zero
if (n > 0) {
    console.log("Positive");
} else if (n < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}

// Divisible by 4
if (n % 4 === 0) {
    console.log("Divisible by 4");
} else {
    console.log("Not divisible by 4");
}

// Perfect square
let sqrt = Math.sqrt(n);

if (Number.isInteger(sqrt)) {
    console.log("Perfect square");
} else {
    console.log("Not a perfect square");
}

