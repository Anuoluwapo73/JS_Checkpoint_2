

function capitalizeWords(sentence) {
    return sentence
        .split(" ")                       // split into words
        .map(word =>
            word.charAt(0).toUpperCase() +  // uppercase first letter
            word.slice(1).toLowerCase()     // keep the rest lowercase
        )
        .join(" ");                       // join back into a string
}

// Example usage:
console.log(capitalizeWords("hello world from javascript"));
// Output: "Hello World From Javascript"
