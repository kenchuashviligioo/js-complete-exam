const users = [
  "ana",
  "nika",
  "elene",
  "diana",
  "avtandili",
  "nini",
  "levani",
  "nugzari",
  "qetevani",
  "zura",
  "teona",
];

const names = [];

for (let i = 0; i < users.length; i++) {
  if (users[i].length > 5) {
    names.push(users[i]);
  }
}

console.log(names);

names.unshift("giorgi");
names.push("mariami");

console.log(names);

const arrOfAges = [15, 12, 25, 18, 20, 19, 34, 45, 17];
const srulwlovani = arrOfAges.filter((age) => age > 18);

console.log(srulwlovani);

const arr1 = [-2, 0, 5, 9, 1];
const arr2 = [6, 3, -4, 10, 7];
let joinedarray = arr1.concat(arr2);

joinedarray = joinedarray.sort((a, b) => b - a);

console.log(joinedarray);

