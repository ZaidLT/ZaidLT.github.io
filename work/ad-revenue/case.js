const deliveries = JSON.parse(document.getElementById('delivery-values').textContent);
const inputs = document.querySelector('fieldset');
function showDelivery() {
  const selected = inputs.querySelector('input:checked');
  for (const [field, text] of Object.entries(deliveries[selected.value])) {
    document.getElementById(field).textContent = text;
  }
}
inputs.addEventListener('change', showDelivery);
window.addEventListener('pageshow', showDelivery);

const records = document.getElementById('rows');
function openLinkedRecords() {
  if (location.hash === '#evidence') records.open = true;
}
document.querySelector('.number-link').addEventListener('click', () => { records.open = true; });
window.addEventListener('hashchange', openLinkedRecords);
openLinkedRecords();
