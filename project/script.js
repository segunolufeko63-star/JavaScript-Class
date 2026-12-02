// 1. Find the element
const countEl = document.querySelector("#count");
const plusBtn = document.querySelector("#plus");
const minusBtn = document.querySelector("#minus");
const resetBtn = document.querySelector("#reset");
// 2. Keep track of number
let count = 0;
// 3. Update the screen
function show() { countEl.textContent = count; }
// 4. React to clicks 
plusBtn.addEventListener("click", () => { count++; show(); });
minusBtn.addEventListener("click", () => { count--; show(); });
resetBtn.addEventListener("click", () => { count = 0; show(); });

restore 