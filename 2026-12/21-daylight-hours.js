function daylightHours(latitude) {
  const table = [
    [-90, 24],
    [-75, 23],
    [-60, 21],
    [-45, 15],
    [-30, 13],
    [-15, 12],
    [0, 12],
    [15, 11],
    [30, 10],
    [45, 9],
    [60, 6],
    [75, 2],
    [90, 0],
  ];

  let closestLat = table[0][0];
  let closestHours = table[0][1];
  let minDistance = Math.abs(latitude - table[0][0]);

  for (let i = 1; i < table.length; i++) {
    const distance = Math.abs(latitude - table[i][0]);
    if (distance < minDistance) {
      minDistance = distance;
      closestLat = table[i][0];
      closestHours = table[i][1];
    }
  }

  return closestHours;
}

console.log(daylightHours(45)); // should return 9.
console.log(daylightHours(0)); // should return 12.
console.log(daylightHours(-90)); // should return 24.
console.log(daylightHours(-10)); // should return 12.
console.log(daylightHours(23)); // should return 10.
console.log(daylightHours(88)); // should return 0.
console.log(daylightHours(-33)); // should return 13.
console.log(daylightHours(70)); // should return 2.

/*
Daylight Hours
December 21st is the winter solstice for the northern hemisphere and the summer solstice for the southern hemisphere. That means it's the day with the least daylight in the north and the most daylight in the south.

Given a latitude number from -90 to 90, return a rough approximation of daylight hours on the solstice using the following table:

Latitude	Daylight Hours
-90	24
-75	23
-60	21
-45	15
-30	13
-15	12
0	12
15	11
30	10
45	9
60	6
75	2
90	0
If the given latitude does not exactly match a table entry, use the value of the closest latitude.
*/
