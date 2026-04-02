function makeCounter(start = 0, step = 1) {
    // your code
    let currVal = start;
    
    return {
        value(){
            if ( step === 0){
                return currVal;
            }
            return currVal
        },
        inc(){
            if ( step === 0){
                return currVal;
            }
            currVal += step
            return currVal
        },
        dec(){
            if ( step === 0){
                return currVal;
            }
            currVal -= step
            return currVal
        }
    };
  }
  
  const c = makeCounter(5, 2);
  // expected: 5, 7, 5
  console.log(c.value(), c.inc(), c.dec());
  
  

