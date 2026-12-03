const priceCents = 2800;
const measurements = {
  S: [19, 27, 17],
  M: [20.5, 28, 18],
  L: [22, 29, 19],
  XL: [24, 30, 20],
};
const historyKey = 'quiet-reps-demo-orders-v1';
const money = cents => new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD', minimumFractionDigits: 0,
}).format(cents / 100);
const byId = id => document.getElementById(id);
const layout = new URLSearchParams(location.search).get('layout') === 'b' ? 'B' : 'A';
const form = byId('order');
const size = byId('size');
const quantity = byId('quantity');
const email = byId('email');
const fit = byId('fit');
const error = byId('error');
const confirmation = byId('confirmation');

byId('layout-' + layout.toLowerCase()).setAttribute('aria-current', 'page');
if (layout === 'B') {
  byId('buy').before(fit);
  fit.open = true;
}
byId('check-fit').addEventListener('click', () => {
  fit.open = true;
  const heading = fit.querySelector('summary');
  heading.focus();
  heading.scrollIntoView({ block: 'nearest' });
});
for (const [label, values] of Object.entries(measurements)) {
  size.add(new Option(label, label));
  const row = byId('measurements').insertRow();
  const heading = document.createElement('th');
  heading.scope = 'row';
  heading.textContent = label;
  row.append(heading);
  for (const value of values) row.insertCell().textContent = value;
}
byId('price').textContent = money(priceCents) + ' USD · Demo price';
byId('intention').addEventListener('change', event => {
  byId('intention-message').textContent = event.target.value
    ? 'Your reminder today: ' + event.target.value + '.'
    : 'Your reason can be simple.';
});

function validQuantity(value) {
  return Number.isInteger(value) && value >= 1 && value <= 5;
}

function updateSummary() {
  const count = quantity.valueAsNumber;
  const ready = Object.hasOwn(measurements, size.value) && validQuantity(count);
  const total = ready ? money(count * priceCents) : '—';
  byId('summary').textContent = ready
    ? size.value + ' × ' + count + ' = ' + total
    : 'Choose a size and enter a quantity from 1 to 5.';
  byId('total').textContent = total;
}

function loadOrders() {
  const orders = JSON.parse(localStorage.getItem(historyKey) ?? '[]');
  if (!Array.isArray(orders)) throw new Error('Invalid order history');
  return orders;
}

function renderHistory(orders) {
  const list = byId('orders');
  list.replaceChildren();
  for (const order of orders) {
    const item = document.createElement('li');
    item.textContent = order.reference + ' · ' + order.size + ' × ' + order.quantity
      + ' · ' + money(order.totalCents) + ' · Layout ' + order.layout;
    list.append(item);
  }
  byId('history-status').textContent = orders.length ? '' : 'No demo orders yet.';
}

function showError(message, field) {
  error.textContent = message;
  error.hidden = false;
  if (field) {
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', 'error');
    field.focus();
  }
}

form.addEventListener('input', event => {
  if (event.target.id !== 'intention') {
    event.target.removeAttribute('aria-invalid');
    event.target.removeAttribute('aria-describedby');
    error.hidden = true;
    updateSummary();
  }
});

form.addEventListener('submit', event => {
  event.preventDefault();
  confirmation.textContent = '';
  error.hidden = true;
  if (!Object.hasOwn(measurements, size.value)) return showError('Choose a size.', size);
  const count = quantity.valueAsNumber;
  if (!validQuantity(count)) return showError('Enter a whole quantity from 1 to 5.', quantity);
  if (!email.validity.valid || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)) {
    return showError('Enter a valid fake email, such as lifter@example.com.', email);
  }
  const order = {
    reference: 'QR-' + crypto.randomUUID().toUpperCase(),
    size: size.value,
    quantity: count,
    totalCents: count * priceCents,
    layout,
  };
  let orders;
  try {
    orders = [order, ...loadOrders()];
    localStorage.setItem(historyKey, JSON.stringify(orders));
  } catch {
    showError('The browser could not save this demo order. Check whether browser storage is available and try again.');
    return;
  }
  confirmation.textContent = 'Demo order — no payment taken. ' + order.reference + ' · ' + money(order.totalCents);
  email.value = '';
  renderHistory(orders);
});

function refreshHistory() {
  try {
    renderHistory(loadOrders());
  } catch {
    byId('history-status').textContent = 'Demo order history could not be loaded.';
  }
}
window.addEventListener('storage', event => {
  if (event.key === historyKey || event.key === null) refreshHistory();
});
updateSummary();
refreshHistory();
