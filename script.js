// Calculator logic without eval()
(function () {
  const display = document.getElementById('resultado');
  const aria = document.getElementById('ariaStatus');

  let left = null;
  let operator = null;
  let waitingForNewNumber = false;

  function updateDisplay(value) {
    display.value = value == null ? '' : String(value);
    if (aria) aria.textContent = display.value || 'zero';
  }

  function compute(a, op, b) {
    a = parseFloat(a);
    b = parseFloat(b);
    if (Number.isNaN(a) || Number.isNaN(b)) return null;
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '*': return a * b;
      case '/': return b === 0 ? 'Erro' : a / b;
    }
    return null;
  }

  function inputDigit(digit) {
    if (waitingForNewNumber) {
      display.value = digit === '.' ? '0.' : digit;
      waitingForNewNumber = false;
    } else {
      if (digit === '.' && display.value.includes('.')) return;
      display.value = (display.value === '' || display.value === '0') && digit !== '.' ? digit : display.value + digit;
    }
    if (aria) aria.textContent = display.value;
  }

  function clearAll() {
    left = null; operator = null; waitingForNewNumber = false; updateDisplay('');
  }

  function handleOperator(nextOperator) {
    if (nextOperator === '.') {
      inputDigit('.');
      return;
    }

    if (nextOperator === 'c') { clearAll(); return; }

    if (nextOperator === '=') {
      if (operator && left != null && display.value !== '') {
        const result = compute(left, operator, display.value);
        updateDisplay(result);
        left = null; operator = null; waitingForNewNumber = true;
      }
      return;
    }

    // nextOperator is + - * /
    if (operator && left != null && !waitingForNewNumber) {
      const result = compute(left, operator, display.value);
      updateDisplay(result);
      left = result;
      operator = nextOperator;
      waitingForNewNumber = true;
      return;
    }

    // set operator
    if (display.value !== '') {
      left = display.value;
      operator = nextOperator;
      waitingForNewNumber = true;
    }
  }

  // wire buttons
  document.querySelectorAll('[data-type]').forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-type');
      const value = btn.getAttribute('data-value');
      if (type === 'valor') inputDigit(value);
      else if (type === 'acao') handleOperator(value);
    });
  });

  // keyboard support
  document.addEventListener('keydown', (e) => {
    if (/^[0-9]$/.test(e.key)) { inputDigit(e.key); e.preventDefault(); }
    else if (e.key === '.') { inputDigit('.'); e.preventDefault(); }
    else if (['+','-','*','/'].includes(e.key)) { handleOperator(e.key); e.preventDefault(); }
    else if (e.key === 'Enter') { handleOperator('='); e.preventDefault(); }
    else if (e.key === 'Escape') { clearAll(); }
    else if (e.key === 'Backspace') {
      // delete last char
      display.value = display.value.slice(0, -1);
      if (aria) aria.textContent = display.value || 'zero';
    }
  });

  // initial
  updateDisplay('');
})();
