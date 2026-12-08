const form = document.querySelector('#budget');
const money = value => value.toLocaleString('en-US', {style:'currency',currency:'USD'});
const show = (id, value) => document.getElementById(id).textContent = value;
form.addEventListener('submit', event => {
  event.preventDefault();
  const income = Number(document.querySelector('#income').value);
  const total = [...document.querySelectorAll('.expense')].reduce((sum, input) => sum + Number(input.value), 0);
  const remaining = income - total;
  const goal = Number(document.querySelector('#goal').value);
  show('total', money(total));
  show('remaining', money(remaining));
  show('status', remaining < 0 ? 'Your expenses exceed your income.' : 'Your expenses are within your income.');
  show('savings', goal === 0 ? 'Set a savings goal to track your progress.' : remaining >= goal ? 'Your budget can cover your savings goal!' : 'Amount still needed for your savings goal: ' + money(goal - remaining));
});
form.addEventListener('reset', () => {
  show('total', '$0.00'); show('remaining', '$0.00');
  show('status', 'Enter your amounts to get started.'); show('savings', '');
});