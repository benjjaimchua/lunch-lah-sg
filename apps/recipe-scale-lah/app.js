const input = (id) => document.getElementById(id);
const original = input('original');
const desired = input('desired');
const amount = input('amount');
const unit = input('unit');
const result = input('scaled');
const format = new Intl.NumberFormat('en-SG', { maximumFractionDigits: 3 });

function scale() {
  if ([original, desired, amount].some((field) => !field.validity.valid)) {
    result.textContent = 'Enter both serving counts and an ingredient amount.';
    return;
  }
  const scaled = amount.valueAsNumber * (desired.valueAsNumber / original.valueAsNumber);
  if (!Number.isFinite(scaled)) {
    result.textContent = 'Enter a smaller ingredient amount.';
    return;
  }
  result.textContent = `For ${desired.valueAsNumber} ${desired.valueAsNumber === 1 ? 'serving' : 'servings'}, use ${format.format(scaled)} ${unit.value}.`;
}

for (const field of [original, desired, amount]) field.addEventListener('input', scale);
unit.addEventListener('change', scale);
scale();
