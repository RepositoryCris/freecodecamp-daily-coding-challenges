function purgeMostFrequent(arr) {
  // 1. Count frequencies
  const frequencyMap = new Map();
  for (let i = 0; i < arr.length; i++) {
    frequencyMap.set(arr[i], (frequencyMap.get(arr[i]) || 0) + 1);
  }

  // 2. Find the max frequency
  let maxValue = -Infinity;
  for (const value of frequencyMap.values()) {
    if (value > maxValue) maxValue = value;
  }

  // 3. Collect all keys tied at max
  const toRemove = new Set();
  for (const [key, value] of frequencyMap) {
    if (value === maxValue) toRemove.add(key);
  }

  // 4. Filter the original array, preserving order and duplicates
  return arr.filter((item) => !toRemove.has(item));
}

console.log(purgeMostFrequent([1, 2, 2, 3])); // should return [1, 3].
console.log(
  purgeMostFrequent(["a", "b", "d", "b", "c", "d", "c", "d", "c", "d"]),
); // should return ["a", "b", "b", "c", "c", "c"].
console.log(
  purgeMostFrequent(["red", "blue", "green", "red", "blue", "green", "blue"]),
); // should return ["red", "green", "red", "green"].
console.log(purgeMostFrequent([5, 5, 5, 5])); // should return [].
console.log(purgeMostFrequent([10, 12, 7, 3, 7, 7, 12, 12])); // should return [10, 3].

/*
Purge Most Frequent
Given an array of values, remove all occurrences of the most frequently occurring element and return the resulting array.

If multiple values are tied for most frequent, remove all of them.
Do not change any of the other elements or their order.
*/
