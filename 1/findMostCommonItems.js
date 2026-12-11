import * as fs from 'fs';
const file = fs.readFileSync('input.txt','utf8');

const items = file.split('\n');
const itemsMap = new Map();

items.forEach((item) => {
  if (itemsMap.has(item)) {
    const currentAmount = itemsMap.get(item);
    itemsMap.set(item, currentAmount + 1);
  } else {
    itemsMap.set(item, 1);
  }
});

const descItemsMap = new Map([...itemsMap.entries()].sort((a, b) => b[1] - a[1]));
const ascItemsMap = new Map([...itemsMap.entries()].sort((a, b) => a[1] - b[1]));

let result = 1;
let counter = 0;

descItemsMap.forEach((value, key) => {
  if (counter <= 2) {
    result *= Number(key);
  }
  counter += 1;
});

console.log("Gizmos, contraptions and apparatuses multiplied: ", result);

result = 1;
counter = 0;

ascItemsMap.forEach((value, key) => {
  if (counter <= 2) {
    result *= Number(key);
  }
  counter += 1;
});

console.log("Thingamabobs, thingamajigs and screws multiplied: ", result);

