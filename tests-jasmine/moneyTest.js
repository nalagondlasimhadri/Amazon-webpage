import { formatCurrency} from '../scripts/utils/money.js';
import { loadProducts } from '../data/products.js';

describe('test suite: formatCurrency',() => {
  
  beforeAll((done) => {
    loadProducts(() => {
      done();
    });
  })

  it('converts cents into dollers',() => {
    expect(formatCurrency(2095)).toEqual('20.95');
  });
   
  it('works with zero',() => {
    expect(formatCurrency(0)).toEqual('0.00');
  });

  it('rounds up to the nerarest cent',() => {
    expect(formatCurrency(2000.5)).toEqual('20.01');
  });
})
