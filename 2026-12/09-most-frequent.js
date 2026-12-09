function mostFrequent(arr) {
  const frequency = new Map()

  for (const element of arr) {
    if (frequency.has(element)) {
      frequency.set(element, frequency.get(element) + 1);
    } else {
      frequency.set(element, 1);
    }
  }

  let mostFrequentKey = null
  let mostFrequentValue = -Infinity

  for (const [key, value] of frequency) {
    if (value > mostFrequentValue) {
      mostFrequentValue = value
      mostFrequentKey = key
    }
  }

  return mostFrequentKey;
}

console.log(mostFrequent(["a", "b", "a", "c"]))// should return "a".
console.log(mostFrequent([2, 3, 5, 2, 6, 3, 2, 7, 2, 9]))// should return 2.
console.log(mostFrequent([true, false, "false", "true", false]))// should return false.
console.log(mostFrequent([40, 20, 70, 30, 10, 40, 10, 50, 40, 60]))// should return 40.)

/*
Most Frequent
Given an array of elements, return the element that appears most frequently.

There will always be a single most frequent element.
*/