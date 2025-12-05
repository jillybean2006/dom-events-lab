/*-------------------------------- Constants --------------------------------*/
const display = document.getElementById('display');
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
  console.log(event.target.innerText);
  if (event.target.classList.contains('number')) {
  }
  if (event.target.innerText === '*') {

  }
});

/*-------------------------------- Functions --------------------------------*/
function appendNumber(number) {
    if (shouldResetScreen){display.value = "" }
    shouldResetScreen = false;
    display.value += number;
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
display.value = roundResult(
    operate(operator, firstNumber, secondNumber)
);
operator = null;
}

function roundResult(number) {
    return Math.round(number * 1000) / 1000;
}

function clear() {
    display.value = "";
    firstNumber = "";
    secondNumber = "";
    operator = null;
}
