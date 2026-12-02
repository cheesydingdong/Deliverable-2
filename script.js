const cards = [...document.querySelectorAll(".card")];
const typeButtons = [...document.querySelectorAll(".type-btn")];
const online = document.getElementById("opt-online");
const inPerson = document.getElementById("opt-inperson");
const borough = document.getElementById("borough");
const countLabel = document.getElementById("resource-count");
const empty = document.getElementById("empty");

let activeType = "all";

function matches(card, ignoreType = false) {
  if (!ignoreType && activeType !== "all" && card.dataset.type !== activeType) return false;
  if (borough.value !== "all" && card.dataset.borough !== borough.value) return false;
  if (online.checked && card.dataset.online !== "true") return false;
  if (inPerson.checked && card.dataset.inperson !== "true") return false;
  return true;
}

function update() {
  let visible = 0;
  cards.forEach((card) => {
    const show = matches(card);
    card.hidden = !show;
    if (show) visible++;
  });

  // Update the counts beside each type of support
  const others = cards.filter((c) => matches(c, true));
  document.querySelectorAll("[data-count]").forEach((el) => {
    const t = el.dataset.count;
    el.textContent = t === "all" ? others.length : others.filter((c) => c.dataset.type === t).length;
  });

  countLabel.textContent = visible;
  empty.hidden = visible !== 0;
}

typeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeType = btn.dataset.type;
    typeButtons.forEach((b) => b.classList.toggle("active", b === btn));
    update();
  });
});

[online, inPerson, borough].forEach((el) => el.addEventListener("change", update));
update();
