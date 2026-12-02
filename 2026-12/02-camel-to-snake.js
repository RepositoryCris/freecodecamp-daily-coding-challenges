function toSnake(camel) {
  let words = [];
  let word = "";
  for (let letter of camel) {
    if (/[a-z]/.test(letter)) {
      word += letter;
    } else {
      words.push(word);
      word = letter.toLowerCase();
    }
  }
  words.push(word);
  console.log(words);
  return words.join("_");
}

console.log(toSnake("helloWorld")); // should return "hello_world".
console.log(toSnake("myVariableName")); // should return "my_variable_name".
console.log(toSnake("freecodecampDailyChallenges")); // should return "freecodecamp_daily_challenges".

/*
Camel to Snake
Given a string in camel case, return the snake case version of the string using the following rules:

The input string will contain only letters (A-Z and a-z) and will always start with a lowercase letter.
Every uppercase letter in the camel case string starts a new word.
Convert all letters to lowercase.
Separate words with an underscore (_).
*/
