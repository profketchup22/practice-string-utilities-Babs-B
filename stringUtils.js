/*
1. Create a new project folder named string-utilities.
2. Inside the folder, create the following files:
○ stringUtils.js: This will be the custom module.
○ app.js: This will be the main file where the module is tested.

Part 2: Practicing String Utilities
1. Create the stringUtils.js Module:
○ Define and export the following functions:
■ capitalize(str): Converts the first letter of a string to
uppercase.
■ reverse(str): Reverses the characters in a string.
■ contains(str, substr): Checks if a substring exists within a
string and returns true or false.
*/

// stringUtils.js
//// Small helper to ensure we always work with strings

function toSafeString(value) {
    if (value === undefined || value === null) return "";
    return String(value);
}

// Function to capitalize the first letter of a string
function capitalize(str) {
    str = toSafeString(str);
    if (str.length === 0) return str;
    return str.charAt(0).toUpperCase() + str.slice(1);
}
// Function to reverse the characters in a string
function reverse(str) {
    str = toSafeString(str);
// split into array, reverse, join back
    return str.split('').reverse().join('');
}

// Function to check if a substring exists within a string
function contains(str, substr) {
    str = toSafeString(str);
    substr = toSafeString(substr);
    if (substr.length === 0) return true; // empty substring always found
    return str.indexOf(substr) !== -1;
}

// Export the functions as a module
module.exports = {
    capitalize,
    reverse,
    contains
};
