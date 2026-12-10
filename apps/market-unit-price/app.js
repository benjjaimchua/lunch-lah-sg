const input = (id) => document.getElementById(id);
const priceA = input('price-a');
const priceB = input('price-b');
const gramsA = input('grams-a');
const gramsB = input('grams-b');
const comparison = input('comparison');
const winner = input('winner');
const format = new Intl.NumberFormat('en-SG', { style: 'currency', currency: 'SGD' });

function compare() {
  if ([priceA, priceB, gramsA, gramsB].some((field) => !field.validity.valid)) {
    comparison.textContent = 'Enter a price and a positive weight for both packs.';
    winner.textContent = '';
    return;
  }
  const centsA = Math.round(priceA.valueAsNumber * 100);
  const centsB = Math.round(priceB.valueAsNumber * 100);
  const weightA = gramsA.valueAsNumber;
  const weightB = gramsB.valueAsNumber;
  const costA = centsA * weightB;
  const costB = centsB * weightA;
  comparison.textContent = `Per 100 g: A ${format.format(centsA / weightA)} · B ${format.format(centsB / weightB)}`;
  if (costA === costB) winner.textContent = 'Both packs cost the same per gram.';
  else winner.textContent = `Pack ${costA < costB ? 'A' : 'B'} costs less per gram.`;
}

for (const field of [priceA, priceB, gramsA, gramsB]) field.addEventListener('input', compare);
compare();
