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
