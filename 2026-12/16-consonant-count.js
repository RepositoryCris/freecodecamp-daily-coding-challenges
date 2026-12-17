function hasConsonantCount(text, target) {
  return text;
}

console.log(hasConsonantCount("helloworld", 7)); // should return true.
console.log(hasConsonantCount("eieio", 5)); // should return false.
console.log(hasConsonantCount("freeCodeCamp Rocks!", 11)); // should return true.
console.log(
  hasConsonantCount("Th3 Qu!ck Br0wn F0x Jump5 0ver Th3 L@zy D0g.", 24),
); // should return false.
console.log(
  hasConsonantCount("Th3 Qu!ck Br0wn F0x Jump5 0ver Th3 L@zy D0g.", 23),
); // should return true.

/*
Consonant Count
Given a string and a target number, determine whether the string contains exactly the target number of consonants.

Consonants are all alphabetic characters except "a", "e", "i", "o", and "u" in any case.
Ignore digits, punctuation, spaces, and other non-letter characters when counting.
*/
