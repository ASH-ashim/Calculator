const previousOperandTextElement = document.getElementById('previous-operand');
const currentOperandTextElement = document.getElementById('current-operand');
const numberButtons = document.querySelectorAll('.number');
const operationButtons = document.querySelectorAll('.operation');
const equalsButton = document.querySelector('[data-operation="="]');
const deleteButton = document.querySelector('[data-operation="DEL"]');
const allClearButton = document.querySelector('[data-operation="AC"]');
const themeSwitch = document.getElementById('theme-switch');
const body = document.body;

let currentOperand = '';
let previousOperand = '';
let operation = undefined;

function appendNumber(number) {
    if (number === '.' && currentOperand.includes('.')) return;
    currentOperand = currentOperand.toString() + number.toString();
}

function chooseOperation(selectedOperation) {
    if (currentOperand === '') return;
    if (previousOperand !== '') {
        compute();
    }
    operation = selectedOperation;
    previousOperand = currentOperand;
    currentOperand = '';
}

function compute() {
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);
    if (isNaN(prev) || isNaN(current)) return;

    let computation;

    switch (operation) {
        case '+':
            computation = prev + current;
            break;
        case '-':
            computation = prev - current;
            break;
        case '*':
            computation = prev * current;
            break;
        case '/':
            if (current === 0) {
                computation = 'Error';
                break;
            }
            computation = prev / current;
            break;
        case '%':
            computation = prev % current;
            break;
        default:
            return;
    }

    currentOperand = isNaN(computation) ? computation : parseFloat(computation.toFixed(10));
    operation = undefined;
    previousOperand = '';
}

function updateDisplay() {
    currentOperandTextElement.innerText = currentOperand;
    previousOperandTextElement.innerText = operation != null ? `${previousOperand} ${operation}` : '';
}

function clear() {
    currentOperand = '';
    previousOperand = '';
    operation = undefined;
}

function deleteNumber() {
    currentOperand = currentOperand.toString().slice(0, -1);
}

function createRipple(element, event) {
    const ripple = document.createElement('div');
    ripple.classList.add('ripple-effect');
    element.appendChild(ripple);

    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    setTimeout(() => ripple.remove(), 600);
}

numberButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        appendNumber(button.dataset.number);
        updateDisplay();
        createRipple(button, e);
    });
});

operationButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        chooseOperation(button.dataset.operation);
        updateDisplay();
        createRipple(button, e);
    });
});

equalsButton.addEventListener('click', (e) => {
    compute();
    updateDisplay();
    createRipple(equalsButton, e);
});

allClearButton.addEventListener('click', (e) => {
    clear();
    updateDisplay();
    createRipple(allClearButton, e);
});

deleteButton.addEventListener('click', (e) => {
    deleteNumber();
    updateDisplay();
    createRipple(deleteButton, e);
});

themeSwitch.addEventListener('change', () => {
    if (themeSwitch.checked) {
        body.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    } else {
        body.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
    }
});

window.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('theme') === 'dark') {
        themeSwitch.checked = true;
        body.setAttribute('data-theme', 'dark');
    }
    updateDisplay();
});


document.addEventListener('keydown', (e) => {
    if (!isNaN(e.key) || e.key === '.') {
        appendNumber(e.key);
    } else if (['+', '-', '*', '/', '%'].includes(e.key)) {
        chooseOperation(e.key);
    } else if (e.key === 'Enter' || e.key === '=') {
        compute();
    } else if (e.key === 'Backspace') {
        deleteNumber();
    } else if (e.key.toLowerCase() === 'c') {
        clear();
    }
    updateDisplay();
});
