//Write a function converts(arr) that converts an array of strings to a single string separated by spaces.
// Input	Output
// ["Hello", "world"]	"Hello world"
// ["I", "love", "coding"]	"I love coding"
// ["JavaScript"]	"JavaScript"
// ["This", "is", "a", "test"]	"This is a test"
// []	"" (empty string)
// ["OpenAI", "creates", "AI"]	"OpenAI creates AI"


function converts(arr) {    let result = "";

    for (let i = 0; i < arr.length; i++) {
        result += arr[i];
        if (i < arr.length - 1) {
            result += " ";
        }
    }
    return result;
}

// Alternative implementation using join method
// function converts(arr) {
//     return arr.join(' ');
// }

console.log(converts(["Hello", "world"])); // "Hello world"
console.log(converts(["I", "love", "coding"])); // "I love coding"
console.log(converts(["JavaScript"])); // "JavaScript"
console.log(converts(["This", "is", "a", "test"])); // "This is a test"
console.log(converts([])); // "" (empty string)
console.log(converts(["OpenAI", "creates", "AI"])); // "OpenAI creates AI"