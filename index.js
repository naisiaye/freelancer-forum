/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

const { useState } = require("react");

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

function getRandomItem(arr) {
  const randomIndex = Math.floor(Math.random() * arr.length);
  return arr[randomIndex];
}

function getRandomRate(min, max) {
  return Math.floor(Math.random() * (200 - 20 + 1)) + 20;
}

function generateRandomFreeLancer() {
  const name = getRandomItem(NAMES);
  const occupation = getRandomItem(OCCUPATIONS);
  const rate = getRandomItem(PRICE_RANGE);

  return {
    name: name,
    occupation: occupation,
    rate: rate,
  };
}

// const [freelancers, setFreelancers] = useState(() => {
//   return Array.from({ length: NUM_FREELANCERS }, (_, index) =>
//     createFreelancer(index)
//   );
// });

// function averageRate() {
//   (avrg = getRandomRate()), NUM_FREELANCERS;
// }
