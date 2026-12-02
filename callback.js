function doHomework(subject, whenDone) {
    console.log(`Doing ${subject} homework...`);
    whenDone();         // call it back
}

function celebrate() {
    console.log("Done! Time to play.");
}

doHomework("maths", celebrate);  // no () on celebrate

// Or write the callback right there:
doHomework("English", () => console.log("Yay!"));     

function appendName(name, append) {
    return append(name)
}
console.log(appendName("Eshter", () => "NIIT IKD" + "Esther"))
console.log(appendName("Titi", () => "NIIT IKJ" + "TITI"))
console.log(appendName("Sunday", () => "NIIT Ajah" + "Sunday"))


//A function that takes a funnction = higher-order
// function calculate(a, b, operation) {
//     return operation (a, b);
// }

// calculate(5, 3, (x, y) => x + y);   // 8
// calculate(5, 3, (x, y) => x * y);   // 15
// calculate(5, 3, (x, y) => x - y);   // 2

// const sum = calculate(5, 3, (x, y) => x + y);
// const product = calculate(5, 3, (x, y) => x * y); 
// const difference = calculate(5, 3, (x, y) => x - y);

// console.log(sum, product, difference);

function calculate (c, d, f, operation) {
    return operation(c, d, f);
}

calculate(5, 3, 2, (x, y, z) => x + y - z);
calculate(5, 3, 2, (x, y, z) => x / y * z);
calculate(5, 3, 2, (x, y, z) => x * y % z);

const sum = calculate (5, 3, 2, (x, y, z) => x + y - z);
const product = calculate (5, 3, 2, (x, y, z) => x / y * z);
const difference = calculate (5, 3, 2, (x, y, z) => x * y % z);

console.log(sum, product, difference)

const products = [
    {name: "Rice", price: 45000, inStock: true},
    {name: "Beans", price:12000, inStock: false},
    {name: "Garri", price:8000, inStock: true},
    {name: "Yam", price:6500, inStock: true} ,
];  

products.forEach(p => {
    console.log(p.name);
});
//  Rice, Beans, Garri, Yam

// You also get the position (index);
products.forEach((p, i) => {
    console.log(`${i + 1}. ${p.name}`);
});


// Items that are true 
products.forEach(p => {
    console.log(p.inStock === true);
}) 

let arrOfNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
arrOfNums.forEach(num => {
    console.log(num * 2);
}); 

arrOfNums.forEach(num => {
    console.log(`2 times ${num} = ${num * 2}`);
})

// Map method
const getAllNamesOfProduct = products.map(p =>  p.name)
const getAllPricesOfProduct = products.map(p => {
    return p.price
})
console.log(getAllNamesOfProduct)
console.log(getAllPricesOfProduct)

const multiply = arrOfNums.map(num => num * 2)
console.log(multiply)

const names = ["Eshter", "Blessing", "Steph", "Aanu"]
const append = names.map(names => {
    return `NIIT_IKD ${names}` 
})
console.log(append)

const places = [
    {city: "Lagos", Population: 230000},
    {city: "Abuja", Population: 100000},
    {city: "Abk",  Population: 50000},
    {city: "Ibadan", Population: 12000}
]
const cities = places.map(p => p.city)
console.log(cities)

const population = places.map(p => p.Population)
console.log(population)

const appendCity = places.map(p => {
    return `Nigeria_${p.city}`
})
console.log(appendCity)

// Filter method
const inStockProducts = products.filter(p  => p.inStock === true)
console.log(inStockProducts)

const  populated = places.filter(p => p.Population >= 100000)
console.log(populated)

const searchTerm = "name"
const  cheap = products.filter (p => p.price < 10000)
const available = products.filter (p => p.inStock)
const results = products.filter (p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))

console.log(cheap)
console.log(available)
console.log(results)

