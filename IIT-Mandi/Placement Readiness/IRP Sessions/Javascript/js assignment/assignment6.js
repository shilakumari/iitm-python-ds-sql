// // Q2: promisify(fn)
// // - Node style: cb(err, data)
// // - Return a function that returns a Promise
// // - Preserve `this`

// function promisify(fn) {
//     return function(...args){
//         return new Promise((resolve, reject) => {
//             let done = false;

//             const cb = (err, data) =>{
//                 if(done) return;
//                 done = true;
//                 err ? reject(err) : resolve(data);
//             };

//             fn.call(this, ...args, cb);
//         });
//     };
//   }
  
// // --------- demo legacy API + tests ----------
// function legacyAdd(a, b, cb) {
//     setTimeout(() => cb(null, a + b), 20);
// }
  
// function legacyFail(cb) {
//     setTimeout(() => cb(new Error('boom')), 10);
// }
  
// const assert = require('assert');
// const { resolve } = require('path/posix');
// (async () => {
//     const addP = promisify(legacyAdd);
//     const sum = await addP(2, 3);
//     assert.strictEqual(sum, 5);
  
//     const failP = promisify(legacyFail);
//     let caught = false;
//     try { await failP(); } catch (e) { caught = e.message === 'boom'; }
//     assert(caught, 'should reject on error');
  
//     // `this` preservation test
//     const obj = {
//       base: 10,
//       inc(x, cb) { setTimeout(() => cb(null, this.base + x), 5); }
//     };
//     const incP = promisify(obj.inc);
//     const out = await incP.call(obj, 7);
//     assert.strictEqual(out, 17);
  
//     console.log('Q2 passed');
// })();
  

// Q3: withTimeout(task, ms, message?)
// - task: Promise | () => Promise
// - reject TimeoutError if exceeds ms
// - clear timer on settle

class TimeoutError extends Error {
    constructor(msg = 'Operation timed out') {
      super(msg);
      this.name = 'TimeoutError';
    }
  }
  
function withTimeout(task, ms, message) {
    // your code
    const promise = typeof task === "function" ? task() : task;

    return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
            reject(new TimeoutError(message));
        }, ms);
        
        promise.then(
            (value) => {
                clearTimeout(timer);
                resolve(value);
            },
            (err) => {
                clearTimeout(timer);
                reject(err);
            }
        );
    });
}
  
  // ----------------- tests -----------------
const assert = require('assert');
const { resolve } = require('path/posix');
  
const okTask = () => new Promise(res => setTimeout(() => res('ok'), 30));
const slowTask = new Promise(res => setTimeout(() => res('late'), 100));
  
(async () => {
    const v1 = await withTimeout(okTask, 80);
    assert.strictEqual(v1, 'ok');
  
    let timedOut = false;
    try { await withTimeout(slowTask, 10, 'too slow'); }
    catch (e) { timedOut = e instanceof TimeoutError && e.message === 'too slow'; }
    assert(timedOut, 'should timeout with custom message');
  
    // ensure passing a Promise directly still works
    const direct = withTimeout(Promise.resolve(42), 50);
    assert.strictEqual(await direct, 42);
  
    console.log('Q3 passed');
  })();
  
  