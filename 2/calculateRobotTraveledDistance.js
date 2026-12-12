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

// PART TWO

let rearrangedDistanceTraveled = 0;
let rearrangedWaypointsList = "";

const waypointsMap = new Map();

currentOrder = [6, 1, 2, 3, 4, 5];
currentPosition = 'r';

waypoints.forEach((waypoint) => {
  if (waypoint === '\n') return;

  if (waypointsMap.has(waypoint)) {
    const currentAmount = waypointsMap.get(waypoint);
    waypointsMap.set(waypoint, currentAmount + 1);
  } else {
    waypointsMap.set(waypoint, 1);
  }
});

function findFurthestDistancePossible(currentThreshold) {
  const furthestWaypointIndex = currentOrder.indexOf(currentThreshold);
  const furthestWaypoint = Object.keys(waypointIndexes).find(key => waypointIndexes[key] === furthestWaypointIndex);
  const amountOfInstructionsLeft = waypointsMap.get(furthestWaypoint);

  if (amountOfInstructionsLeft > 0) {
    rearrangedDistanceTraveled += currentThreshold;
    rearrangedWaypointsList += furthestWaypoint;
    waypointsMap.set(furthestWaypoint, amountOfInstructionsLeft - 1);
    currentPosition = furthestWaypoint;
  } else if (currentThreshold > 0) {
    findFurthestDistancePossible(currentThreshold - 1);
  }

  return;
}

waypoints.forEach((waypoint) => {
  switch (currentPosition) {
    case 'r':
      currentOrder = order.slice(5).concat(order.slice(0, 5));
      findFurthestDistancePossible(6);
      break;
    case 'o':
      currentOrder = order.slice(4).concat(order.slice(0, 4));
      findFurthestDistancePossible(6);
      break;
    case 'y':
      currentOrder = order.slice(3).concat(order.slice(0, 3));
      findFurthestDistancePossible(6);
      break;
    case 'g':
      currentOrder = order.slice(2).concat(order.slice(0, 2));
      findFurthestDistancePossible(6);
      break;
    case 'b':
      currentOrder = order.slice(1).concat(order.slice(0, 1));
      findFurthestDistancePossible(6);
      break;
    case 'v':
      currentOrder = order;
      findFurthestDistancePossible(6);
      break;
    default:
      break;
  }
})

console.log("Max distance traveled when rearranged: ", rearrangedDistanceTraveled);
console.log("Rearrange waypoints list: ", rearrangedWaypointsList);

