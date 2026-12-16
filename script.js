let current = '0', previous = null, operator = null, fresh = false;
const display = document.getElementById('display');

function calc(a, b, op) {
  a = parseFloat(a); b = parseFloat(b);
  if (op === '+') return a + b;
  if (op === '-') return a - b;
  if (op === '*') return a * b;
  if (op === '/') return b === 0 ? 'Error' : a / b;
}
function clean(r) { return r === 'Error' ? r : String(parseFloat(r.toFixed(10))); }
function reset() { current = '0'; previous = null; operator = null; fresh = false; }

document.querySelector('.keys').addEventListener('click', (e) => {
  const k = e.target.dataset.k;
  if (!k) return;
  if (current === 'Error') reset();

  if (k === 'C') reset();
  else if ('0123456789'.includes(k)) { current = (current === '0' || fresh) ? k : current + k; fresh = false; }
  else if (k === '.') { if (fresh) { current = '0.'; fresh = false; } else if (!current.includes('.')) current += '.'; }
  else if ('+-*/'.includes(k)) {
    if (operator && !fresh) current = clean(calc(previous, current, operator));
    previous = current; operator = k; fresh = true;
  }
  else if (k === '=' && operator) {
    current = clean(calc(previous, current, operator));
    previous = null; operator = null; fresh = true;
  }
  display.textContent = current;
});