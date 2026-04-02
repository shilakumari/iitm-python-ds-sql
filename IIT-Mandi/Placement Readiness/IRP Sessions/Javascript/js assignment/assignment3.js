// function normalizeUser(user) {
//     // Use object destructuring, renaming, and defaults.
//     // Return a NEW object: { id, name, role }
//     // Do not mutate the input.
//     const {id, name:n, fullName, role="user"} = user;
//     const name = n??fullName;

//     return {id, name, role};
//   }
  
//   const USERS = [
//     { id: 1, name: 'Ava', role: 'admin' },
//     { id: 2, fullName: 'Mia' },            // no role, name under a different key
//     { id: 3, name: 'Zed', role: undefined } // role might be undefined
//   ];
  
  
//   // --- quick checks ---
//   console.log(normalizeUser(USERS[0]));
//   // Expected: { id: 1, name: 'Ava', role: 'admin' }
  
//   console.log(normalizeUser(USERS[1]));
//   // Expected: { id: 2, name: 'Mia', role: 'user' }
  
//   console.log(normalizeUser(USERS[2]));
//   // Expected: { id: 3, name: 'Zed', role: 'user' }
  
  

// function sortedByScoreDesc(rows) {
//     // Return a NEW array sorted by (score DESC, id ASC).
//     // Must NOT mutate 'rows'.

//     const copy = [];
//     for(let i=0; i<rows.length; i++){
//         copy[i] = rows[i];
//     }

//     for(let i=0; i<copy.length-1; i++){
//         for(let j=0; j<copy.length-i-1;j++){
//             const a = copy[j];
//             const b = copy[j+1];

//             if(b.score>a.score || (b.score===a.score && b.id<a.id)){
//                 const temp = copy[j];
//                 copy[j] = copy[j+1];
//                 copy[j+1] = temp
//             }
//         }
//     }
//     return copy;
//   }
  
//   const SCORES = [
//     { id: 101, score: 72 },
//     { id: 102, score: 88 },
//     { id: 103, score: 72 }
//   ];
    
//   // --- quick checks ---
//   const out = sortedByScoreDesc(SCORES);
//   console.log('original:', SCORES);
//   // Expected original unchanged: [ {id:101,score:72}, {id:102,score:88}, {id:103,score:72} ]
  
//   console.log('sorted:', out);
//   // Expected sorted: [ {id:102,score:88}, {id:101,score:72}, {id:103,score:72} ]
  
  
// function bumpQty(items, targetId, delta) {
//     // Return a NEW array; update only the matching item immutably.
//     // Clamp qty to a minimum of 0.
//     let found = false;
//     const updated = items.map(item=>{
//         if(item.id===targetId){
//             found =true;
//             return {...item, qty:Math.max(0,item.qty + delta)};
//         }
//         return item;
//     });
//     return found?updated:[...items];
//   }
  
//   const INVENTORY = [
//     { id: 1, name: 'Pen',  qty: 10 },
//     { id: 2, name: 'Book', qty: 3  },
//     { id: 3, name: 'Bag',  qty: 0  }
//   ];
    
//   // --- quick checks ---
//   const inv1 = bumpQty(INVENTORY, 2, +5);
//   console.log(inv1);
//   // Expected: [{id:1, name:'Pen', qty:10}, {id:2, name:'Book', qty:8}, {id:3, name:'Bag', qty:0}]
  
//   const inv2 = bumpQty(INVENTORY, 3, -2);
//   console.log(inv2);
//   // Expected: qty for id=3 remains 0 (clamped)
  
//   console.log(Object.is(INVENTORY, inv1));
//   // Expected: false (new array)
//   console.log(INVENTORY[0] === inv1[0]);
//   // Expected: true (untouched objects may be shared by reference)
  
  
function groupByRole(users) {
    // Return a NEW object: { role: [sorted ids...] }
    // Do not mutate input. Ensure IDs in each role are ascending.
    const result = {};
    for(const user of users){
        const {id, role} = user;
        if(!result[role]){
            result[role] = [];
        }
        result[role].push(id);
    }

    for(const role in result){
        result[role] = [...result[role]].sort((a,b)=>a-b);
    }
    return result;
  }
  

  const USERS2 = [
    { id: 4, name: 'Ana',  role: 'editor' },
    { id: 5, name: 'Ben',  role: 'admin'  },
    { id: 6, name: 'Chia', role: 'editor' },
    { id: 7, name: 'Dev',  role: 'admin'  },
    { id: 8, name: 'Eve',  role: 'viewer' }
  ];
  
  
  // --- quick checks ---
  console.log(groupByRole(USERS2));
  // Expected example:
  // {
  //   admin:  [5, 7],
  //   editor: [4, 6],
  //   viewer: [8]
  // }
  
  