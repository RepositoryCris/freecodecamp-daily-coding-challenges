function longestWord(sentence) {
  let longest = "";
  const cleanWords = sentence.split(" ").replace(/[^A-Za-z]/, "");
  longest = words[0];
  for (let i = 1; i < words.length; i++) {
    console.log(words[i].length);
    if (words[i].length > longest.length) {
      longest = words[i];
    }
  }
  return longest;
}

console.log(longestWord("The quick red fox")); // should return "quick".
console.log(longestWord("Hello coding challenge.")); // should return "challenge".
console.log(longestWord("Do Try This At Home.")); // should return "This".
console.log(
  longestWord(
    "This sentence... has commas, ellipses, and an exclamation point!",
  ),
); // should return "exclamation".
console.log(longestWord("A tie? No way!")); // should return "tie".
console.log(longestWord("Wouldn't you like to know.")); // should return "Wouldnt".

/*
Longest Word
Given a sentence string, return the longest word in the sentence.

Words are separated by a single space.
Only letters (a-z, case-insensitive) count toward the word's length.
If there are multiple words with the same length, return the first one that appears.
Return the word as it appears in the given string, with punctuation removed.
*/
