/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

const state = {
  numberOfFreelancers: [],
};

function getRandomItem(arr) {
  const randomIndex = Math.floor(Math.random() * arr.length);
  return arr[randomIndex];
}
function getRandomRate() {
  return (
    Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1)) +
    PRICE_RANGE.min
  );
}

function createFreelancer() {
  return {
    name: getRandomItem(NAMES),
    occupation: getRandomItem(OCCUPATIONS),
    rate: getRandomRate(),
  };
}

for (let i = 0; i < NUM_FREELANCERS; i++) {
  state.numberOfFreelancers.push(createFreelancer());
}

function getAverageRate() {
  let totalRate = 0;
  const totalCount = state.numberOfFreelancers.length;
  for (const freelancer of state.numberOfFreelancers) {
    totalRate += freelancer.rate;
  }
  return totalRate / totalCount;
}

state.averageRate = getAverageRate();

function createFreelancersArray() {
  for (let counter = 1; counter <= NUM_FREELANCERS; counter++) {
    const newFreelancer = createFreelancer();
    state.numberofFreelancers.push(newFreelancer);
  }
}

//show freelancer item
function generateFreelancerTr(data) {
  return `<tr>
      <td>${data.name}</td>
      <td>${data.occupation}</td>
      <td>$${data.rate}</td>
    </tr>`;
}

//generate tbody list
function generateFreelancerList() {
  let rows = "";
  for (const freelancer of state.numberOfFreelancers) {
    let row = generateFreelancerTr(freelancer);
    rows += row;
  }
  return `<tbody>${rows}</tbody>`;
}

function showAverageRate() {
  return `<p>The average rate is $${state.averageRate} </p>`;
}

function app() {
  return `<h1>Freelancer Forum</h1>
  ${showAverageRate()}
  <table>
  <thead>
    <tr>
      <th>NAME</th>
      <th>OCCUPATION</th>
      <th>RATE</th>
    </tr>
  </thead>
  ${generateFreelancerList()}
</table>
  `;
}

function renderApp() {
  document.querySelector("#app").innerHTML = app();
}

document.addEventListener("DOMContentLoaded", renderApp);
