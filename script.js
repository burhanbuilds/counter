let count = 0;
const countEl = document.getElementById("count");
const btnDec = document.getElementById("decrease");
const btnRes = document.getElementById("reset");
const btnInc = document.getElementById("increase");

function increase() {
  count = count + 1;
  countEl.textContent = count;
}

btnInc.addEventListener("click", increase);

function reset() {
  count = 0;
  countEl.textContent = count;
}

btnRes.addEventListener("click", reset);

function decrease() {
  count = count - 1;
  countEl.textContent = count;
}

btnDec.addEventListener("click", decrease);
