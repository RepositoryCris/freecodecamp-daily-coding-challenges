function updateInventory(inventory, shipment) {
  // Map item name -> its position in inventory
  const indexMap = new Map();
  inventory.forEach(([qty, name], i) => indexMap.set(name, i));

  // Track new items in shipment order, summing duplicates
  const newItems = new Map(); // name -> quantity

  for (const [qty, name] of shipment) {
    if (indexMap.has(name)) {
      inventory[indexMap.get(name)][0] += qty;
    } else {
      newItems.set(name, (newItems.get(name) || 0) + qty);
    }
  }

  // Append new items in first-seen order
  for (const [name, qty] of newItems) {
    inventory.push([qty, name]);
  }

  return inventory;
}

console.log(
  updateInventory(
    [
      [2, "apples"],
      [5, "bananas"],
    ],
    [
      [1, "apples"],
      [3, "bananas"],
    ],
  ),
); // should return [[3, "apples"], [8, "bananas"]].
console.log(
  updateInventory(
    [
      [2, "apples"],
      [5, "bananas"],
    ],
    [
      [1, "apples"],
      [3, "bananas"],
      [4, "oranges"],
    ],
  ),
); // should return [[3, "apples"], [8, "bananas"], [4, "oranges"]].
console.log(
  updateInventory(
    [],
    [
      [10, "apples"],
      [30, "bananas"],
      [20, "oranges"],
    ],
  ),
); // should return [[10, "apples"], [30, "bananas"], [20, "oranges"]].
console.log(
  updateInventory(
    [
      [0, "Bowling Ball"],
      [0, "Dirty Socks"],
      [0, "Hair Pin"],
      [0, "Microphone"],
    ],
    [
      [1, "Hair Pin"],
      [1, "Half-Eaten Apple"],
      [1, "Bowling Ball"],
      [1, "Toothpaste"],
    ],
  ),
); // should return [[1, "Bowling Ball"], [0, "Dirty Socks"], [1, "Hair Pin"], [0, "Microphone"], [1, "Half-Eaten Apple"], [1, "Toothpaste"]].

/*
Inventory Update
Given a 2D array representing the inventory of your store, and another 2D array representing a shipment you have received, return your updated inventory.

Each element in the arrays will have the format: [quantity, "item"], where quantity is an integer and "item" is a string.
Update items in the inventory by adding the quantity of any matching items from the shipment.
If a received item does not exist in the current inventory, add it as a new entry to the end of the inventory.
Return inventory in the order it was given with new items at the end in the order they appear in the shipment.
For example, given an inventory of [[2, "apples"], [5, "bananas"]] and a shipment of [[1, "apples"], [3, "bananas"]], return [[3, "apples"], [8, "bananas"]].
*/
