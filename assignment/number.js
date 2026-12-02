let num = "42px"
console.log(typeof(Number("42")))
console.log(Number("42"))
console.log(Number(num))
console.log(parseInt(num))
console.log(parseFloat("3.5kg"))
console.log(String(42)) 
console.log(typeof(Number.isNaN("42")))
console.log(Number.isNaN(42))


console.log(3.14159.toFixed(2))
console.log((1250000).toLocaleString());
console.log(Number.isInteger(4.2));
console.log((42).toString()) 

console.log(Math.round(4.5))
console.log(Math.floor(4.9))
console.log(Math.ceil(4.1))
console.log(Math.trunc(-4.7))
console.log(Math.abs(-7))
console.log(Math.max(3, 9, 2))
console.log(Math.min(3, 9, 2)) 
console.log(Math.sqrt(16))
console.log(Math.pow(2, 5))

// A dice rol: 1 to 6
const roll = Math.floor(Math.random() *6) + 1;
console.log("this is the dice num " + roll)
// A random item for an array
const tips = ["Drink water", "Take a break", "Stretch"];
const pick = tips[Math.floor(Math.random() * tips.length)];

wsg 