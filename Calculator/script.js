/* ELEMENTS */

const resultDisplay =
    document.getElementById("result");

const expressionDisplay =
    document.getElementById("expression");


/* VARIABLES */

let currentInput = "0";
let previousInput = null;
let operator = null;
let shouldReset = false;


/* OPERATOR SYMBOLS */

const operatorSymbols = {
    "+": "+",
    "-": "−",
    "*": "×",
    "/": "÷"
};


/* UPDATE DISPLAY */

function updateDisplay() {
    resultDisplay.textContent = currentInput;
}


/* CHECK OPERATOR */

function isOperator(value) {
    return ["+", "-", "*", "/"].includes(value);
}


/* FORMAT NUMBER */

function formatNumber(number) {

    if (!Number.isFinite(number)) {
        return "Error";
    }

    return String(Number(number.toPrecision(12)));
}


/* CLEAR CALCULATOR */

function clearCalculator() {

    currentInput = "0";
    previousInput = null;
    operator = null;
    shouldReset = false;

    expressionDisplay.textContent = "Ready";

    updateDisplay();
}


/* NUMBER INPUT */

function appendNumber(value) {

    if (currentInput === "Error") {
        clearCalculator();
    }

    if (shouldReset) {

        currentInput =
            value === "." ? "0." : value;

        shouldReset = false;

        updateDisplay();
        return;
    }

    if (
        value === "." &&
        currentInput.includes(".")
    ) {
        return;
    }

    if (
        currentInput === "0" &&
        value !== "."
    ) {

        currentInput = value;

    } else if (currentInput.length < 16) {

        currentInput += value;

    }

    updateDisplay();
}


/* SELECT OPERATOR */

function chooseOperator(value) {

    if (currentInput === "Error") return;

    if (operator && !shouldReset) {
        calculate(false);
    }

    previousInput = Number(currentInput);
    operator = value;
    shouldReset = true;

    expressionDisplay.textContent =
        `${previousInput} ${operatorSymbols[value]}`;
}


/* CALCULATE */

function calculate(showExpression = true) {

    if (
        operator === null ||
        previousInput === null ||
        currentInput === "Error"
    ) {
        return;
    }

    const first = previousInput;
    const second = Number(currentInput);

    let answer;

    switch (operator) {

        case "+":
            answer = first + second;
            break;

        case "-":
            answer = first - second;
            break;

        case "*":
            answer = first * second;
            break;

        case "/":

            if (second === 0) {

                currentInput = "Error";

                expressionDisplay.textContent =
                    "Cannot divide by zero";

                previousInput = null;
                operator = null;
                shouldReset = true;

                updateDisplay();
                return;
            }

            answer = first / second;
            break;
    }

    const calculation =
        `${first} ${operatorSymbols[operator]} ${second}`;

    currentInput = formatNumber(answer);

    if (showExpression) {
        expressionDisplay.textContent =
            `${calculation} =`;
    }

    previousInput = null;
    operator = null;
    shouldReset = true;

    updateDisplay();
}


/* DELETE */

function deleteNumber() {

    if (
        currentInput === "Error" ||
        shouldReset
    ) {

        currentInput = "0";
        shouldReset = false;

    } else {

        currentInput =
            currentInput.slice(0, -1) || "0";

    }

    updateDisplay();
}


/* POSITIVE / NEGATIVE */

function changeSign() {

    if (
        currentInput === "Error" ||
        currentInput === "0"
    ) {
        return;
    }

    currentInput =
        String(Number(currentInput) * -1);

    updateDisplay();
}


/* PERCENTAGE */

function percentage() {

    if (currentInput === "Error") return;

    currentInput =
        formatNumber(Number(currentInput) / 100);

    shouldReset = true;

    updateDisplay();
}


/* BUTTON EVENTS */

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;
        const action = button.dataset.action;

        if (value !== undefined) {

            if (isOperator(value)) {

                chooseOperator(value);

            } else {

                appendNumber(value);

            }

        }

        if (action === "clear") {
            clearCalculator();
        }

        if (action === "delete") {
            deleteNumber();
        }

        if (action === "calculate") {
            calculate();
        }

        if (action === "sign") {
            changeSign();
        }

        if (action === "percent") {
            percentage();
        }

    });

});


/* KEYBOARD SUPPORT */

document.addEventListener("keydown", event => {

    const key = event.key;

    if (/^[0-9.]$/.test(key)) {

        appendNumber(key);

    } else if (isOperator(key)) {

        chooseOperator(key);

    } else if (
        key === "Enter" ||
        key === "="
    ) {

        event.preventDefault();
        calculate();

    } else if (key === "Backspace") {

        deleteNumber();

    } else if (key === "Escape") {

        clearCalculator();

    } else if (key === "%") {

        percentage();

    }

});


/* INITIALIZE */

updateDisplay();