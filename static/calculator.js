// Global variables for calculator state
let currentInput = '0';
let operator = null;
let previousInput = null;
let waitForSecondNumber = false; // Flag to indicate if the next number should start fresh

const display = document.getElementById('display');
const buttons = document.querySelectorAll('.buttons button');

// Function to update the display text
function updateDisplay() {
    // Limit display size to prevent overflow
    display.value = currentInput.substring(0, 15);
}

// Handles number and decimal clicks/keys
function handleNumber(value) {
    if (waitForSecondNumber) {
        currentInput = value === '.' ? '0.' : value;
        waitForSecondNumber = false;
    } else {
        if (value === '.') {
            if (!currentInput.includes('.')) {
                currentInput += '.';
            }
        } else {
            // Replace '0' only if it's the sole character and not followed by a '.'
            currentInput = currentInput === '0' && value !== '.' ? value : currentInput + value;
        }
    }
}

// Core calculation logic
function calculate(num1, num2, op) {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (op === '+') return n1 + n2;
    if (op === '-') return n1 - n2;
    if (op === '*') return n1 * n2;
    if (op === '/') {
        if (n2 === 0) return 'Error';
        return n1 / n2;
    }
    return n2; // Should not happen
}

// Handles operator clicks/keys (+, -, *, /)
function handleOperator(nextOperator) {
    const inputValue = parseFloat(currentInput);

    if (previousInput === null) {
        previousInput = inputValue;
    } else if (operator) {
        const result = calculate(previousInput, currentInput, operator);
        currentInput = String(result);
        previousInput = result;
    }

    // Prepare for the next operation
    operator = nextOperator;
    waitForSecondNumber = true;
}

// Handles the equals button/key
function handleEquals() {
    if (previousInput === null || operator === null) return;
    
    // Perform final calculation
    const result = calculate(previousInput, currentInput, operator);

    currentInput = String(result);
    operator = null;
    previousInput = null; // Reset for a new calculation
    waitForSecondNumber = false;
}

// Handles Clear (C) and Backspace (<)
function handleUtility(value) {
    if (value === 'C') {
        currentInput = '0';
        operator = null;
        previousInput = null;
        waitForSecondNumber = false;
    } else if (value === '<') {
        // Backspace functionality
        if (currentInput.length > 1) {
            currentInput = currentInput.slice(0, -1);
        } else {
            currentInput = '0';
        }
    }
}

// --- Event Listeners ---

// 1. Button Click Listener
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.getAttribute('data-value');

        if (!isNaN(parseFloat(value)) || value === '.') { // Number or Decimal
            handleNumber(value);
        } else if (value === '=') { // Equals
            handleEquals();
        } else if (value === 'C' || value === '<') { // Clear or Backspace
            handleUtility(value);
        } else { // Operator
            handleOperator(value);
        }
        
        updateDisplay();
    });
});

// 2. Keyboard Event Listener
document.addEventListener('keydown', (event) => {
    const key = event.key;
    event.preventDefault(); // Stop default browser actions

    if (!isNaN(parseFloat(key))) { // Numbers (0-9)
        handleNumber(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/') { // Operators
        handleOperator(key);
    } else if (key === 'Enter' || key === '=') { // Equals
        handleEquals();
    } else if (key === '.') { // Decimal
        handleNumber(key);
    } else if (key === 'Escape' || key === 'c' || key === 'C') { // Clear All
        handleUtility('C');
    } else if (key === 'Backspace') { // Backspace
        handleUtility('<');
    }
    
    updateDisplay();
});

// Initialize display
updateDisplay();