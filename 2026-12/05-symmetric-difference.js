function difference(arr1, arr2) {
  const setA = new Set(arr1);
  const setB = new Set(arr2);
  const result = [];
  const added = new Set();

  // Values only in arr1
  for (const val of arr1) {
    if (!setB.has(val) && !added.has(val)) {
      result.push(val);
      added.add(val);
    }
  }

  // Values only in arr2
  for (const val of arr2) {
    if (!setA.has(val) && !added.has(val)) {
      result.push(val);
      added.add(val);
    }
  }

  return result;
}


/*
Symmetric Difference
Given two arrays, return a new array containing the symmetric difference of them.

The symmetric difference between two sets is the set of values that appear in either set, but not both.
Return the values in the order they first appear in the input arrays.
*/

console.log(difference([1, 2, 3], [3, 4, 5]))// should return [1, 2, 4, 5].
console.log(difference(["a", "b"], ["c", "b"]))// should return ["a", "c"].
console.log(difference([1, "a", 2], [2, "b", "a"]))// should return [1, "b"].
console.log(difference([1, 3, 5, 7, 9], [1, 2, 3, 4, 5, 6, 7, 8, 9]))// should return [2, 4, 6, 8].
