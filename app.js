// app.js
const { capitalize, reverse, contains } = require('./stringUtils');

// Test the capitalize function
console.log(capitalize("hello")); // Output: "Hello"
console.log(capitalize("")); // Output: ""
console.log(capitalize(null)); // Output: ""

// Test the reverse function
console.log(reverse("hello")); // Output: "olleh"
console.log(reverse("")); // Output: ""
console.log(reverse(undefined)); // Output: ""

// Test the contains function
console.log(contains("hello world", "world")); // Output: true
console.log(contains("hello world", "WORLD")); // Output: false
console.log(contains("hello world", "")); // Output: true