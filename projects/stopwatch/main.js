// Minimal stopwatch — no libraries
let t0 = 0, running = false, timer;
const el = (id) => document.getElementById(id);
const T = el("t");
function tick(){ T.textContent = ((Date.now()-t0)/1000).toFixed(1); }
el("start").onclick = () => { if (!running){ running = true; t0 = Date.now() - (parseFloat(T.textContent)||0)*1000; timer = setInterval(tick, 100); } };
el("stop").onclick = () => { running = false; clearInterval(timer); };
el("reset").onclick = () => { running = false; clearInterval(timer); T.textContent = "0.0"; };
