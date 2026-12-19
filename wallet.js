const codes = [
  ["Boarding pass", "You", "flight", "SFO to JFK"],
  ["Moonlight Live", "Maya", "concert", "Floor A"],
  ["Gym membership", "You", "gym", "Studio 12"],
  ["Coffee rewards", "Alex", "coffee", "Cafe"],
];
const input = document.querySelector("input");
const filters = [...document.querySelectorAll(".filters button")];
const names = filters.map((button) => button.textContent);
const results = document.querySelector("#results");
let selected = 0;
function render() {
  const matches = codes.filter((code) =>
    code.join(" ").toLowerCase().includes(input.value.trim().toLowerCase()),
  );
  const groups = [
    matches,
    matches.filter((code) => code[1] === "You"),
    matches.filter((code) => code[1] !== "You"),
  ];
  filters.forEach((button, i) => {
    button.textContent = names[i] + " (" + groups[i].length + ")";
    button.setAttribute("aria-pressed", selected === i);
  });
  results.innerHTML =
    groups[selected]
      .map(
        ([name, person, image, content]) =>
          `<div class="row"><img alt="" src="assets/${image}.svg"><div>${name}<small>${content}</small></div><span>${person}</span></div>`,
      )
      .join("") || "<p>No matching codes. Try another name or select All.</p>";
}
filters.forEach((button, i) =>
  button.addEventListener("click", () => {
    selected = i;
    render();
  }),
);
input.addEventListener("input", render);
render();
