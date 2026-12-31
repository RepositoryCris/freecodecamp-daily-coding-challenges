function toScreamingSnakeCase(variableName) {
  return variableName
    .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1_$2")
    .replace(/[-_]+/g, "_")
    .toUpperCase()
    .replace(/^_+|_+$/g, "");
}

console.log(toScreamingSnakeCase("userEmail")); // should return "USER_EMAIL".
console.log(toScreamingSnakeCase("UserPassword")); // should return "USER_PASSWORD".
console.log(toScreamingSnakeCase("user_id")); // should return "USER_ID".
console.log(toScreamingSnakeCase("user-address")); // should return "USER_ADDRESS".
console.log(toScreamingSnakeCase("username")); // should return "USERNAME".
console.log(toScreamingSnakeCase("my_variable_name")); // should return "MY_VARIABLE_NAME".

/*
SCREAMING_SNAKE_CASE
Given a string representing a variable name, return the variable name converted to SCREAMING_SNAKE_CASE.

The given variable names will be written in one of the following formats:

camelCase
PascalCase
snake_case
kebab-case
In the above formats, words are separated by an underscore (_), a hyphen (-), or a new word starts with a capital letter.

To convert to SCREAMING_SNAKE_CASE:

Make all letters uppercase
Separate words with an underscore (_)
*/
