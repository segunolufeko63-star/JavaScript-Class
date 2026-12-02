const title = document.querySelector("#title");
title.textContent = "Welcome!";
title.style.color = "red";
title.style.backgroundColor = "pink";
title.classList.add("big");
title.classList.remove("big")
title.classList.toggle("hidden");
title.innerHTML = "<b>Bold</b> welcome";

const note = document.querySelector(".note1");
note.style.backgroundColor = "green";
note.style.color = "black"
const notes = document.querySelectorAll(".note2");
notes[0].style.backgroundColor = "blue";
notes[0].style.color = "black"
const btn = document.querySelector("#btn");
btn.style.backgroundColor = "lightgray";
btn.style.color = "black";
btn.style.borderRadius = "10px";
btn.style.width = "170px";
btn.style.height = "70px";
btn.style.fontSize = "18px";
btn.style.fontWeight = "bold"
btn.addEventListener("click" , function(){
    alert("You clicked me");
})

const input = document.querySelector("#nameInput");
const output = document.querySelector("#output");
document.querySelector("#hiBtn").addEventListener("click", () => {
    output.textContent = `Hello, ${input.value}!`;
});


const input1 = document.querySelector("#usernameInput");
const input2 = document.querySelector("#emailInput");
const input3 = document.querySelector("passwordInput");
const output1 = document.querySelector("#usernameOutput");
const output2 = document.querySelector("#emailOutput");
const output3 = document.querySelector("#passwordOutput");

document.querySelector("#hiBtn").addEventListener("click", () => {
    output1.textContent = `Your name is : ${input1.value}!`;
    output2.textContent = `Your email is : ${input2.value}!`;
    output3.textContent = `Your password  is : ${input3.value}!`;
});