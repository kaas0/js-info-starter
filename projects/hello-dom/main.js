// Minimal DOM demo
const btn = document.getElementById("btn");
const out = document.getElementById("out");
let n = 0;
btn.addEventListener("click", () => {
  n += 1;
  out.textContent = `Clicks: ${n}`;
});
