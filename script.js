const facts = [
  "Honey never spoils; edible honey has been found in ancient Egyptian tombs.",
  "Octopuses have three hearts and blue blood.",
  "Bananas are berries, but strawberries are not.",
  "A single bolt of lightning can contain enough energy to toast 100,000 slices of bread.",
  "Venus rotates backward compared to most planets in the solar system.",
  "A group of flamingos is called a flamboyance.",
  "There are more possible chess games than atoms in the known universe.",
  "A day on Venus is longer than its year.",
  "Wombat poop is cube-shaped.",
  "The Eiffel Tower can be 15 cm taller during the summer when iron expands.",
  "Humans and giraffes have the same number of vertebrae in their necks: seven.",
  "Sharks existed before trees did.",
  "Your taste buds have a lifespan of about 10 days.",
  "A sea otter holds hands while sleeping to stay together.",
  "A full NASA space suit costs roughly $12 million."
];

const factText = document.getElementById("factText");
const newFactBtn = document.getElementById("newFactBtn");
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

let currentFactIndex = -1;

function getRandomFactIndex() {
  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * facts.length);
  } while (randomIndex === currentFactIndex && facts.length > 1);
  return randomIndex;
}

function showFact() {
  const nextIndex = getRandomFactIndex();
  currentFactIndex = nextIndex;
  factText.classList.remove("fade-in");
  void factText.offsetWidth;
  factText.textContent = facts[nextIndex];
  factText.classList.add("fade-in");
}

function setTheme(theme) {
  body.setAttribute("data-theme", theme);
  themeToggle.querySelector(".toggle-icon").textContent = theme === "dark" ? "☀️" : "🌙";
}

function toggleTheme() {
  const nextTheme = body.getAttribute("data-theme") === "dark" ? "light" : "dark";
  setTheme(nextTheme);
  localStorage.setItem("dailyFactsTheme", nextTheme);
}

newFactBtn.addEventListener("click", showFact);
themeToggle.addEventListener("click", toggleTheme);

const savedTheme = localStorage.getItem("dailyFactsTheme") || "light";
setTheme(savedTheme);

window.addEventListener("load", () => {
  showFact();
});
