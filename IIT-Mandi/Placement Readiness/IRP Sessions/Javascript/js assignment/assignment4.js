// function normalizePrices(items, fx) {
//     // return a NEW array with { id, name, price, currency, priceINR, finalPrice }
//     // use map, avoid mutation

//     return items.map(item=>{

//         //Extract required fields
//         const id = item.id;
//         const name = item.name;
//         const price = item.price;
//         const currency = item.currency;
//         const gst = item.gst;

//         //Check if price is a number
//         const validPrice = (typeof price === "number") && !isNaN(price) ? price : 0;

//         //Conversion rate
//         const rate = fx[currency];

//         //Handle unknown currency
//         if(!rate){
//             return {
//                 id,
//                 name,
//                 price:validPrice,
//                 currency,
//                 priceINR:0,
//                 finalPrice:0,
//                 note: "Unknown Currency"
//             };
//         }

//         //Convert and calculate
//         const priceINR = validPrice * rate;
//         const finalPrice = Math.round(priceINR * (1 + (gst || 0)));

//         //return new object
//         return {
//             id,
//             name,
//             price:validPrice,
//             currency,
//             priceINR,
//             finalPrice,
//         };
//     });

// }
  
// const FX = { USD_INR: 84.5, EUR_INR: 92.0 }; // sample rates
// const products = [
//   { id: 1, name: 'Mouse',  price: 15,  currency: 'USD_INR', gst: 0.18 },
//   { id: 2, name: 'Keyboard', price: 20,  currency: 'USD_INR', gst: 0.18 },
//   { id: 3, name: 'SSD',    price: 70,  currency: 'EUR_INR', gst: 0.18 }
// ];

// // quick check
// console.table(normalizePrices(products, FX));
  

// function selectHighValueActive(orders, minAmount) {
//     // return orders that are (status in {'paid','shipped'}) AND total >= minAmount AND has items
//     return orders.filter(order => 
//         (order.status === 'paid' || order.status === 'shipped') &&
//         order.total >= minAmount &&
//         Array.isArray(order.items) &&
//         order.items.some(item => item && Object.keys(item).length)
//         );
//   }
  
// const orders = [
//     { id: 101, status: 'paid',    total: 2999, items: [{ sku:'B1', qty:1 }] },
//     { id: 102, status: 'pending', total: 499,  items: [] },
//     { id: 103, status: 'shipped', total: 1599, items: [{ sku:'G9', qty:2 }] },
//     { id: 104, status: 'cancelled', total: 7500, items: [{ sku:'P4', qty:1 }] }
// ];

// // quick checks
// console.table(selectHighValueActive(orders, 1000));
  
    
// function analyzeUsers(rows) {
//     const acc = { roleCounts: {}, domains: new Set() };
//     // use forEach to fill acc; don't mutate input rows/objects

//     rows.forEach(row => {
//         //handle role counts
//         const role = row.role ? row.role : 'unknown';
//         acc.roleCounts[role] = (acc.roleCounts[role] || 0) + 1;

//         //handle domains
//         const email = row.email;
//         if(typeof email === 'string' && email.includes('@')){
//             const domain = email.toLowerCase().split('@')[1];
//             if(domain) acc.domains.add(domain);
//         }
//     });

//     //convert Set to sorted array
//     acc.domains = Array.from(acc.domains).sort();
//     return acc;
//   }
  
// const users = [
//     { id:1, name:'Ava', role:'admin', email:'AVA@Example.com' },
//     { id:2, name:'Raj', role:'user',  email:'raj@work.io' },
//     { id:3, name:'Mia', role:'user',  email:'mia@SCHOOL.edu' },
//     { id:4, name:'Zed', role:'admin', email:'zed@work.io' }
// ];
  
// // quick check
// console.log(analyzeUsers(users));
      


function summarizeCart(lines) {
    // 1) reduce -> grouped object { [sku]: { qty, revenue } } and totals
    // 2) Object.entries(...) -> array -> sort by revenue desc

    const result = lines.reduce((acc, line) => {
        const {sku, qty, price} = line;
        const revenue = qty * price;

        //initialize if not exists
        if(!acc.bySku[sku]){
            acc.bySku[sku] = {sku, qty:0, revenue:0};
        }

        //accumulate per sku
        acc.bySku[sku].qty += qty;
        acc.bySku[sku].revenue += revenue;

        //track overall total
        acc.totalQty += qty;
        acc.totalRevenue += revenue;

        return acc;
    }, {bySku:{}, totalQty:0, totalRevenue:0});

    return result;
}
  
const lines = [
    { sku:'B1', qty:2, price:300 },   // price per unit
    { sku:'G9', qty:1, price:2500 },
    { sku:'B1', qty:1, price:300 },
    { sku:'C3', qty:4, price:150 }
];  
  
// quick check
console.log(summarizeCart(lines));
  
  