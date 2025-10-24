const display = document.querySelector('.display p');
const buttons = document.querySelectorAll('.keypad button');

let currentInput = '';
let previousInput = '';
let operator = null;

// Function to update display
function updateDisplay(value) {
  display.textContent = value || '0';
}

// Function to handle button clicks
buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.textContent;

    if (!isNaN(value) || value === '.') {
      currentInput += value;
      updateDisplay(currentInput);
    } else if (value === 'DEL') {
      currentInput = currentInput.slice(0, -1);
      updateDisplay(currentInput);
    } else if (value === 'RESET') {
      currentInput = '';
      previousInput = '';
      operator = null;
      updateDisplay('0');
    } else if (['+', '-', 'x', '/'].includes(value)) {
      if (currentInput === '' && previousInput !== '') {
        operator = value;
      } else if (currentInput !== '') {
        if (previousInput !== '') {
          calculate();
        }
        operator = value;
        previousInput = currentInput;
        currentInput = '';
      }
    } else if (value === '=') {
      calculate();
    }
  });
});

// Perform calculation
function calculate() {
  if (previousInput === '' || currentInput === '' || !operator) return;

  let result;
  const prev = parseFloat(previousInput);
  const current = parseFloat(currentInput);

  switch (operator) {
    case '+':
      result = prev + current;
      break;
    case '-':
      result = prev - current;
      break;
    case 'x':
      result = prev * current;
      break;
    case '/':
      result = current === 0 ? 'Error' : prev / current;
      break;
  }

  updateDisplay(result);
  currentInput = result.toString();
  previousInput = '';
  operator = null;
}

// Optional: Handle keyboard input
document.addEventListener('keydown', (e) => {
  const key = e.key;

  if (!isNaN(key) || key === '.') {
    currentInput += key;
    updateDisplay(currentInput);
  } else if (['+', '-', '*', '/'].includes(key)) {
    operator = key === '*' ? 'x' : key;
    previousInput = currentInput;
    currentInput = '';
  } else if (key === 'Enter' || key === '=') {
    calculate();
  } else if (key === 'Backspace') {
    currentInput = currentInput.slice(0, -1);
    updateDisplay(currentInput);
  } else if (key.toLowerCase() === 'r') {
    currentInput = '';
    previousInput = '';
    operator = null;
    updateDisplay('0');
  }
});
