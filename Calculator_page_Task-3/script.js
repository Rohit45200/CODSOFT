let display = document.getElementById("display");
let currentInput = "";

function appendNumber(num) {
    if (currentInput === "0" && num !== ".") {
        currentInput = num;
    } else {
        currentInput += num;
    }
    updateDisplay();
}

function appendOperator(op) {
    if (currentInput === "") return;
    const lastChar = currentInput.slice(-1);
    if ("+-*/".includes(lastChar)) {
        currentInput = currentInput.slice(0, -1);
    }
    currentInput += op;
    updateDisplay();
}

function clearDisplay() {
    currentInput = "";
    updateDisplay();
}

function backspace() {
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
}

function calculateResult() {
    try {
        currentInput = eval(currentInput).toString();
        updateDisplay();
    } catch {
        display.textContent = "Error";
        currentInput = "";
    }
}

function updateDisplay() {
    display.textContent = currentInput || "0";
}

// ✅ Keyboard Support
document.addEventListener("keydown", (event) => {
    if (!isNaN(event.key)) {
        appendNumber(event.key);
    } else if ("+-*/".includes(event.key)) {
        appendOperator(event.key);
    } else if (event.key === "Enter") {
        event.preventDefault();
        calculateResult();
    } else if (event.key === "Backspace") {
        backspace();
    } else if (event.key === "Escape") {
        clearDisplay();
    } else if (event.key === ".") {
        appendNumber(".");
    }
});