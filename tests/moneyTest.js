import {formatCurrency} from '../scripts/utils/money.js';

console.log('test suite: formatCurrency');

console.log('converts cents into dollers');

if (formatCurrency(2095) === '20.95') {
  console.log('passed');
} else {                         // BASIC TEST CASES
  console.log('failed');
}

console.log('works with zero');

if (formatCurrency(0) === '0.00') {
  console.log('passed');
} else {                          //EDGE CASES (if there are any)
  console.log('failed');
}
console.log('rounds up to the nearest  cent');

if (formatCurrency(2000.5) === '20.01') {
  console.log('passed');
} else {                         //EDGE CASES (if there are any)
  console.log('failed');
}