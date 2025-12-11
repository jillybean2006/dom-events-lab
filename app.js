/*-------------------------------- Constants --------------------------------*/
const display = document.querySelector('.display');
/*-------------------------------- Variables --------------------------------*/
let firstNumber =".";
let secondNumber = "";
let operator = null;
let shouldResetScreen = false;
/*------------------------ Cached Element References ------------------------*/

/*----------------------------- Event Listeners -----------------------------*/
const buttons = document.querySelectorAll('.button');

const calculator = document.querySelector('#calculator');

calculator.addEventListener('click', (event) => {

  // numbers 
  const value = event.target.innerText;
   if (event.target.classList.contains("number")) {
     appendNumber(value);
     updateDisplay();
     return; 
   }

  // operators 
if (
  value === "+" ||
    value === "-" ||
  value === "*" ||
    value === "/" ) {
  setOperation(value);
  updateDisplay();
  return;
}
  //equals
  if(value === "=" {
    calculate();
    updateDisplay();
    return;

    //c
    if (value === "C") {
      clear();
      updateDisplay();
      return;
  }
});

/*-------------------------------- Functions --------------------------------*/
function appendNumber(number) {
    if (shouldResetScreen) { 
      display.textContent = ""; 
    shouldResetScreen = false;
    } 
  display.textContent += number;
}

function setOperation(op) {
    if (operator !== null) evaluate();
    firstNumber = display.value;
    operator = op;
    shouldResetScreen = true;
}

function calculate() {
if (operator === null || shouldResetScreen) return;
secondNumber = display.value;
display.textContent = roundResult(
    operate(operator, firstNumber, secondNumber)
);
operator = null;
}

function roundResult(number) {
    return Math.round(number * 1000) / 1000;
}

function clear() {
    display.textContent = "";
    firstNumber = "";
    secondNumber = "";
    operator = null;
}

function operate(operator, a, b)
a = parseFloat(a);
b = parseFloat(b);

switch (operator) {
  case "+":
    return a + b;
  case "-":
    return a - b;
  case "*":
    return a * b;
  case "/":
    if (b === 0) return "Error";
    return a / b;
  default:
    return null;
}
}
function evaluate() {
  calculate();
}
function updateDisplay() {
}
