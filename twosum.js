function lengthLastWord(s) {
  // 1) Trim trailing spaces
  let trimmedString = s.trim();
  
  // 2) Split the trimmed string
  let words = trimmedString.split(" ");
  let last Word = words[words.length - 1];
  
  // 3) Check if words array has length
  if (__________) {
    return 0;
  }
  
  // 4) Return length of last element in the array
  return words[__________].length;
}

// Fill in the blanks, then test:
console.log(lengthLastWord("Hello World")); // Expect 5
console.log(lengthLastWord("Learning is fun")); // Expect 3
console.log(lengthLastWord("     ")); // Expect 0