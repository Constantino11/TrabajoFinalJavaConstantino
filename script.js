const currenciesURL = 'data/exchangeRates.json';
let exchangeRates = {};

document.addEventListener('DOMContentLoaded', () => {
  fetch(currenciesURL)
    .then(response => response.json())
    .then(data => {
      exchangeRates = data;
      populateCurrencyOptions(Object.keys(data));
    })
    .catch(error => {
      Swal.fire('Error', 'No se pudieron cargar las tasas de cambio.', 'error');
    });

  document.getElementById('converterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    convertCurrency();
  });
});

function populateCurrencyOptions(currencies) {
  const fromSelect = document.getElementById('fromCurrency');
  const toSelect = document.getElementById('toCurrency');

  currencies.forEach(currency => {
    const option1 = document.createElement('option');
    option1.value = currency;
    option1.textContent = currency;

    const option2 = option1.cloneNode(true);

    fromSelect.appendChild(option1);
    toSelect.appendChild(option2);
  });

  // Precarga por defecto
  fromSelect.value = 'USD';
  toSelect.value = 'EUR';
}

function convertCurrency() {
  const amount = parseFloat(document.getElementById('amount').value);
  const from = document.getElementById('fromCurrency').value;
  const to = document.getElementById('toCurrency').value;

  if (isNaN(amount) || amount <= 0) {
    Swal.fire('Advertencia', 'Por favor, ingresa un monto válido.', 'warning');
    return;
  }

  if (from === to) {
    Swal.fire('Advertencia', 'Las monedas deben ser diferentes.', 'warning');
    return;
  }

  const rateFrom = exchangeRates[from];
  const rateTo = exchangeRates[to];

  const converted = (amount / rateFrom) * rateTo;
  displayResult(amount, from, converted, to);
}

function displayResult(amount, from, result, to) {
  const container = document.getElementById('resultContainer');
  container.textContent = `${amount} ${from} = ${result.toFixed(2)} ${to}`;
}
