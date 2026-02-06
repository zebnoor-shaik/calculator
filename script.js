let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

let currentValue = "";
let previousValue = "";
let operator = "";
let displayExpression = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        let value = button.innerText;

        if (value === "C") {
            clearDisplay();
        } else if (value === "=") {
            calculate();
        } else if (isOperator(value)) {
            handleOperator(value);
        } else {
            appendNumber(value);
        }
    });
});

function isOperator(value) {
    return ["+", "-", "/", "*"].includes(value);
}

function appendNumber(value) {
    currentValue += value;
    displayExpression += value;
    display.value = displayExpression;
}

function handleOperator(value) {
    if (currentValue === "") return;

    operator = value;
    previousValue = currentValue;
    displayExpression += value;
    display.value = displayExpression;
    currentValue = "";
}

function calculate() {
    if (operator === "" || currentValue === "") return;

    let num1 = parseFloat(previousValue);
    let num2 = parseFloat(currentValue);
    let result;

    switch (operator) {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "*":
            result = num1 * num2;
            break;
        case "/":
            result = num2 !== 0 ? num1 / num2 : "Error";
            break;
    }

    display.value = result;
    currentValue = result.toString();
    displayExpression = currentValue;
    previousValue = "";
    operator = "";
}

function clearDisplay() {
    currentValue = "";
    previousValue = "";
    operator = "";
    displayExpression = "";
    display.value = "";
}