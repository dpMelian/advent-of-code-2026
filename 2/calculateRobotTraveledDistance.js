import * as fs from 'fs';
const file = fs.readFileSync('input.txt','utf8');

const waypoints = file.split('');

const order = [1, 2, 3, 4, 5, 6];
let currentOrder = [6, 1, 2, 3, 4, 5];

let distanceTraveled = 0;

const waypointIndexes = {
  'r': 0,
  'o': 1,
  'y': 2,
  'g': 3,
  'b': 4,
  'v': 5
}

let currentPosition = 'r';

waypoints.forEach((waypoint) => {
  switch (waypoint) {
    case 'r':
      distanceTraveled += currentOrder[waypointIndexes[waypoint]];
      currentOrder = order.slice(5).concat(order.slice(0, 5));
      break;
    case 'o':
      distanceTraveled += currentOrder[waypointIndexes[waypoint]];
      currentOrder = order.slice(4).concat(order.slice(0, 4));
      break;
    case 'y':
      distanceTraveled += currentOrder[waypointIndexes[waypoint]];
      currentOrder = order.slice(3).concat(order.slice(0, 3));
      break;
    case 'g':
      distanceTraveled += currentOrder[waypointIndexes[waypoint]];
      currentOrder = order.slice(2).concat(order.slice(0, 2));
      break;
    case 'b':
      distanceTraveled += currentOrder[waypointIndexes[waypoint]];
      currentOrder = order.slice(1).concat(order.slice(0, 1));
      break;
    case 'v':
      distanceTraveled += currentOrder[waypointIndexes[waypoint]];
      currentOrder = order;
      break;
    default:
      break;
  }
  currentPosition = waypoint;
})

console.log(distanceTraveled);

