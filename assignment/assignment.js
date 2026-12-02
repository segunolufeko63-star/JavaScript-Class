alert("RAZAQ")

let age = 17;
console.log("My age is " + age);

function isEven(n) {
    return n % 2 === 0;
}
  
console.log(isEven(4)); // true
console.log(isEven(7)); // false


document.getElementById("colorBtn").addEventListener("click", function() {
    document.body.style.backgroundColor = "lightblue";
});

if (nameInput.trim() === "") {
    document.getElementById("greeting").textContent = "Please Enter Your Name!";
}