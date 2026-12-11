function compressString(sentence) {
  const words = sentence.split(" ");
  const result = [];
  let currentWord = words[0];
  let count = 1;

  for (let i = 1; i < words.length; i++) {
    if (words[i] === currentWord) {
      count++;
    } else {
      result.push(count > 1 ? `${currentWord}(${count})` : currentWord);
      currentWord = words[i];
      count = 1;
    }
  }
  // flush the final run
  result.push(count > 1 ? `${currentWord}(${count})` : currentWord);

  return result.join(" ");
}

console.log(compressString("yes yes yes please")); // should return "yes(3) please".
console.log(compressString("I have have have apples")); // should return "I have(3) apples".
console.log(compressString("one one three and to the the the the")); // should return "one(2) three and to the(4)".
console.log(
  compressString("route route route route route route tee tee tee tee tee tee"),
); // should return "route(6) tee(6)".

/*
String Compression
Given a string sentence, return a compressed version of the sentence where consecutive duplicate words are replaced by the word followed with the number of times it repeats in parentheses.

Only consecutive duplicates are compressed.
Words are separated by single spaces.
For example, given "yes yes yes please", return "yes(3) please".
*/
