// Q1: delay(ms, value)
// - Resolve with `value` after ms
// - Reject TypeError if ms is invalid

function delay(ms, value) {
    // your code
    return new Promise((resolve, reject) => {
        if(typeof ms !== 'number' || !Number.isFinite(ms) || ms < 0){
            return reject(new TypeError("ms is invalid."));
        }
        setTimeout(() => resolve(value), ms);
    });
  }

// ----------------- tests -----------------
const assert = require('assert');

(async () => {
  const t0 = Date.now();
  const v = await delay(500, 'ok');
  const dt = Date.now() - t0;

  assert.strictEqual(v, 'ok');
  assert(dt >= 45, 'should wait ~50ms');

  let threw = false;
  try { 
    await delay(NaN, 1); 
  } catch (e) { 
    threw = e instanceof TypeError; 
  }
  assert(threw, 'invalid ms should throw TypeError');

  console.log('Q1 passed');
})();

