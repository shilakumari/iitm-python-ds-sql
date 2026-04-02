function greet(user){
    if (user == null){
        return "Hi, Guest";
    }

    const name = user.name ?? "Guest";
    const city = user?.address?.city ?? "Unknown";

    return `Hi, ${name} from ${city}`;
}

console.log(greet());                                   // "Hi, Guest"
console.log(greet({ name: "Alice", address: { city: "Pune" } }));// "Hi, Alice from Pune"
console.log(greet({ name: "", address: {} }));          // "Hi,  from Unknown"
console.log(greet({}));                                 // "Hi, Guest from Unknown"



function toNumberSafe(x){
    const n = Number(x);
    return Number.isFinite(n) && x !== "" ? n:null;
}

function sumSafe(arr){
    return arr.reduce((sum, item) => {
        let n = toNumberSafe(item);
        return n !== null ? sum + n : sum;
    }, 0)
}

console.log(sumSafe([10, "5", "X", "", false]));//10 + 5 + 0 = 15
console.log(toNumberSafe("5"));
