// ===== Math functions =====
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

// Returns null when the operation can't be done (dividing by 0)
function operate(operator, a, b) {
  switch (operator) {
    case "+":
      return add(a, b);
    case "-":
      return subtract(a, b);
    case "*":
      return multiply(a, b);
    case "/":
      if (b === 0) {
        return null;
      }
      return divide(a, b);
    default:
      return null;
  }
}

// ===== Calculator state =====
let firstNumber = null;
let operator = null;
let secondNumber = null;

let displayValue = "0";
let shouldResetDisplay = false; // the next digit starts a new number
let lastPressedOperator = false; // used to catch two operators in a row
let justCalculated = false; // a result from "=" is on the display
let hasError = false;

const MAX_LENGTH = 12;
const OPERATOR_SYMBOLS = { "+": "+", "-": "−", "*": "×", "/": "÷" };

// ===== Elements =====
const currentDisplay = document.querySelector("#current");
const historyDisplay = document.querySelector("#history");
const digitButtons = document.querySelectorAll("[data-digit]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const decimalButton = document.querySelector("#decimal-btn");
const equalsButton = document.querySelector("#equals-btn");
const clearButton = document.querySelector("#clear-btn");
const backspaceButton = document.querySelector("#backspace-btn");

// ===== Display =====
function updateDisplay() {
  currentDisplay.textContent = displayValue;
  currentDisplay.classList.toggle("small", hasError);

  // Only one decimal point allowed in the number being typed
  decimalButton.disabled = !shouldResetDisplay && displayValue.includes(".");

  // Highlight the operator that is waiting for the second number
  operatorButtons.forEach((button) => {
    button.classList.toggle("active", lastPressedOperator && button.dataset.operator === operator);
  });
}

function setHistory(text) {
  historyDisplay.textContent = text;
}

// Rounds long decimals so they fit on the display
function formatResult(number) {
  const rounded = Math.round(number * 1e8) / 1e8;
  let text = String(rounded);

  if (text.length > MAX_LENGTH) {
    // Very big or very small numbers: use scientific notation and drop extra zeros
    text = rounded.toExponential(5).replace(/\.?0+e/, "e");
  }

  return text;
}

function showError() {
  firstNumber = null;
  operator = null;
  secondNumber = null;
  displayValue = "Nice try. You can't divide by 0!";
  hasError = true;
  shouldResetDisplay = true;
  lastPressedOperator = false;
  justCalculated = false;
  setHistory("");
  updateDisplay();
}

// ===== Button actions =====
function clearAll() {
  firstNumber = null;
  operator = null;
  secondNumber = null;
  displayValue = "0";
  shouldResetDisplay = false;
  lastPressedOperator = false;
  justCalculated = false;
  hasError = false;
  setHistory("");
  updateDisplay();
}

function inputDigit(digit) {
  if (hasError) {
    clearAll();
  }

  // A new digit after "=" starts a brand new calculation
  if (justCalculated) {
    firstNumber = null;
    justCalculated = false;
    setHistory("");
  }

  if (shouldResetDisplay) {
    displayValue = digit;
    shouldResetDisplay = false;
  } else if (displayValue === "0") {
    displayValue = digit;
  } else if (displayValue.length < MAX_LENGTH) {
    displayValue += digit;
  }

  lastPressedOperator = false;
  updateDisplay();
}

function inputDecimal() {
  if (hasError) {
    clearAll();
  }

  if (justCalculated) {
    firstNumber = null;
    justCalculated = false;
    setHistory("");
  }

  if (shouldResetDisplay) {
    displayValue = "0.";
    shouldResetDisplay = false;
  } else if (!displayValue.includes(".") && displayValue.length < MAX_LENGTH) {
    displayValue += ".";
  }

  lastPressedOperator = false;
  updateDisplay();
}

function chooseOperator(nextOperator) {
  if (hasError) {
    return;
  }

  // Two operators in a row: just switch to the newest one, don't calculate
  if (lastPressedOperator) {
    operator = nextOperator;
    setHistory(`${firstNumber} ${OPERATOR_SYMBOLS[operator]}`);
    updateDisplay();
    return;
  }

  if (operator === null) {
    firstNumber = Number(displayValue);
  } else {
    // There is already a pair waiting, so calculate it first (12 + 7 - ...)
    secondNumber = Number(displayValue);
    const result = operate(operator, firstNumber, secondNumber);

    if (result === null) {
      showError();
      return;
    }

    displayValue = formatResult(result);
    firstNumber = Number(displayValue);
  }

  operator = nextOperator;
  shouldResetDisplay = true;
  lastPressedOperator = true;
  justCalculated = false;
  setHistory(`${firstNumber} ${OPERATOR_SYMBOLS[operator]}`);
  updateDisplay();
}

function evaluate() {
  // Only calculate when there are two numbers and an operator
  if (hasError || operator === null || lastPressedOperator) {
    return;
  }

  secondNumber = Number(displayValue);
  const result = operate(operator, firstNumber, secondNumber);

  if (result === null) {
    showError();
    return;
  }

  setHistory(`${firstNumber} ${OPERATOR_SYMBOLS[operator]} ${secondNumber} =`);
  displayValue = formatResult(result);
  firstNumber = Number(displayValue);
  operator = null;
  secondNumber = null;
  shouldResetDisplay = true;
  lastPressedOperator = false;
  justCalculated = true;
  updateDisplay();
}

function backspace() {
  if (hasError) {
    clearAll();
    return;
  }

  // Results and numbers that are about to be replaced can't be edited
  if (shouldResetDisplay) {
    return;
  }

  displayValue = displayValue.slice(0, -1);

  if (displayValue === "" || displayValue === "-") {
    displayValue = "0";
  }

  updateDisplay();
}

// ===== Event listeners =====
digitButtons.forEach((button) => {
  button.addEventListener("click", () => inputDigit(button.dataset.digit));
});

operatorButtons.forEach((button) => {
  button.addEventListener("click", () => chooseOperator(button.dataset.operator));
});

decimalButton.addEventListener("click", inputDecimal);
equalsButton.addEventListener("click", evaluate);
clearButton.addEventListener("click", clearAll);
backspaceButton.addEventListener("click", backspace);

// ===== Keyboard support =====
document.addEventListener("keydown", (event) => {
  // Leave browser shortcuts like Ctrl+C and Ctrl+R alone
  if (event.ctrlKey || event.metaKey || event.altKey) {
    return;
  }

  const key = event.key;

  if (key >= "0" && key <= "9") {
    inputDigit(key);
  } else if (key === ".") {
    inputDecimal();
  } else if (key === "+" || key === "-" || key === "*" || key === "/") {
    event.preventDefault(); // stops "/" from opening quick find in some browsers
    chooseOperator(key);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault(); // stops Enter from also clicking a focused button
    evaluate();
  } else if (key === "Backspace") {
    backspace();
  } else if (key === "Escape" || key === "Delete" || key.toLowerCase() === "c") {
    clearAll();
  }
});

updateDisplay();
