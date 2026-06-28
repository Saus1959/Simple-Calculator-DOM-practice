const display = document.getElementById("calc-display");
const numBtns = document.querySelectorAll(".btn");
const btnSolve = document.querySelector(".btneval");
const btnAC = document.querySelector(".btnAC");
const deleteBtn = document.querySelector(".delete");
const operatorBtns = document.querySelectorAll(".operator");
const operators = Array.from(operatorBtns, (btn) => btn.innerText);
const body = document.body;

const solve = () => {
  if (display.innerText.includes("%")) {
    const [before, after] = display.innerText.split("%");
    display.innerText = (before / 100) * after;
  } else if (display.innerText !== "") {
    display.innerText = eval(display.innerText);
  }
};

const addNumber = (value) => {
  if (value === ".") {
    const maxIndex = Math.max(
      ...operators.map((op) => display.innerText.lastIndexOf(op)),
    );
    const lastOperand = display.innerText.slice(maxIndex + 1);
    if (lastOperand.includes(".")) return;
  }
  display.innerText += value;
};

const addOperator = (value) => {
  if (
    display.innerText !== "" &&
    !operators.includes(display.innerText.at(-1))
  ) {
    display.innerText += value;
  }
};

numBtns.forEach((item) => {
  item.onclick = () => addNumber(item.innerText);
});

operatorBtns.forEach((item) => {
  item.onclick = () => addOperator(item.innerText);
});

btnSolve.onclick = solve;
btnAC.onclick = () => (display.innerText = "");
deleteBtn.onclick = () => (display.innerText = display.innerText.slice(0, -1));

body.addEventListener("keydown", (e) => {
  numBtns.forEach((item) => {
    if (item.innerText === e.key) addNumber(e.key);
  });

  operatorBtns.forEach((item) => {
    if (item.innerText === e.key) addOperator(e.key);
  });

  if (e.key === "=" || e.key === "Enter") solve();
  if (e.key === "Backspace") display.innerText = display.innerText.slice(0, -1);
});
