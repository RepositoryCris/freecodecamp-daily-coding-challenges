function titleCase(title) {
  const words = title.split(" ");
  const capitalized = [];

  for (let i = 0; i < words.length; i++) {
    let lowerCase =
      words[i].slice(0, 1).toUpperCase() + words[i].slice(1).toLowerCase();
    capitalized.push(lowerCase);
    lowerCase = "";
  }

  return capitalized.join(" ");
}

console.log(titleCase("hello world")); // should return "Hello World".
console.log(titleCase("the quick brown fox")); // should return "The Quick Brown Fox".
console.log(titleCase("JAVASCRIPT AND PYTHON")); // should return "Javascript And Python".
console.log(titleCase("AvOcAdO tOAst fOr brEAkfAst")); // should return "Avocado Toast For Breakfast".

/*
Capitalize It
Given a string title, return a new string formatted in title case using the following rules:

Capitalize the first letter of each word.
Make all other letters in each word lowercase.
Words are always separated by a single space.
*/
