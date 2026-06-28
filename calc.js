const display = document.getElementById("calc-display");
const numBtns = document.querySelectorAll(".btn");
const btnSolve = document.querySelector(".btneval");
const btnAC = document.querySelector(".btnAC");
const deleteBtn = document.querySelector(".delete");
const operatorBtns = document.querySelectorAll(".operator");
const operators = Array.from(operatorBtns, (button) => button.innerText);
const body = document.body;

numBtns.forEach((item) => {
  item.onclick = () => {
    if (item.innerText === ".") {
      let maxIndex = -1;
      for (let operator of operators) {
        const operatorIndex = display.innerText.lastIndexOf(operator);
        if (operatorIndex > maxIndex) {
          maxIndex = operatorIndex;
        }
      }
      const lastOperand = display.innerText.slice(maxIndex + 1);
      if (!lastOperand.includes(".")) {
        display.innerText += item.innerText;
      }
    } else {
      display.innerText += item.innerText;
    }
  };

  body.addEventListener("keydown", (e) => {
    if (item.innerText === e.key) {
      display.innerText += +e.key;
    }
  });
});

operatorBtns.forEach((item) => {
  item.onclick = () => {
    if (display.innerText !== "") {
      if (!operators.includes(display.innerText.at(-1))) {
        display.innerText += item.innerText;
      }
    }
  };

  body.addEventListener("keydown", (e) => {
    if (item.innerText === e.key) {
      if (display.innerText !== "") {
        if (!operators.includes(display.innerText.at(-1))) {
          display.innerText += item.innerText;
        }
      }
    }

    if (e.key === "=") {
      display.innerText = "Error";
    }
  });
});

btnSolve.onclick = () => {
  if (display.innerText.includes("%")) {
    const BeforePercentOperator = display.innerText.split("%")[0];
    const AfterPercentOperator = display.innerText.split("%")[1];
    display.innerText = (BeforePercentOperator / 100) * AfterPercentOperator;
  } else {
    if (display.innerText !== "")
      display.innerText = eval(`${display.innerText}`);
  }
};

body.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    if (display.innerText.includes("%")) {
      const BeforePercentOperator = display.innerText.split("%")[0];
      const AfterPercentOperator = display.innerText.split("%")[1];
      display.innerText = (BeforePercentOperator / 100) * AfterPercentOperator;
    } else {
      if (display.innerText !== "")
        display.innerText = eval(`${display.innerText}`);
    }
  }
});

body.addEventListener("keydown", (e) => {
  if (e.key === "Backspace") {
    display.innerText = display.innerText.slice(0, -1);
  }
});

btnAC.onclick = () => {
  display.innerText = "";
};

deleteBtn.onclick = () => {
  display.innerText = display.innerText.slice(0, -1);
};

/* for (let operator of operators) {
        const lastNum = display.innerText
          .replaceAll(operator, "|")
          .split("|")
          .at(-1);
        if (!lastNum.includes(".")) {
          display.innerText += item.innerText;
        }
      } */ // dots solution v1
