function greet(){
    alert("Hello World")
    console.log("Hello World");
}

greet()

//function with parameters 
function greeting(name){
    alert(`Hello ${name}`);
    console.log(`Hello ${name}`);
}
greeting("Juwon");


function addTwoNumbers(x,y){
    console.log(x + y)
}

addTwoNumbers(10 , 20)
addTwoNumbers(2 , 3)
addTwoNumbers(25 , 30)

function multiplyTwoNumbers(x,y){
    console.log(x * y)
}

addTwoNumbers(15 , 3)

function moduloTwoNumbers(x,y){
    console.log(x % y)
}

addTwoNumbers(15 , 3)

function subtractTwoNumbers(x,y){
    console.log(x - y)
}

addTwoNumbers(15 , 3)

function divideTwoNumbers(x,y){
    console.log(x / y)
}

addTwoNumbers(15 , 3)

//arrow functions

const getGrade =(score) => {
    if(score >= 70){
        console.log(`With your score of ${score} , your grade is A`);
    } else if(score >= 60) {
        console.log(`With your score of ${score} , your grade is B`);
    } else if(score >= 50) {
        console.log(`With your score of ${score} , your grade is C`);
    } else{
        console.log("Please retake the exams")
    }
};
getGrade(20)
getGrade(60)
getGrade(15)

const examScore = (score) => {
    if(score >= 70){
        console.log(`Your name is ${name}. with your score of ${score} your grade is A`);
    } else if(score >= 60) {
        console.log(`Your name is ${name}. with your score of ${score} your grade is B`);
    } else if(score >= 50) {
        console.log(`Your name is ${name}. with your score of ${score} your grade is B`);
    } else {
        console.log(`Retake your exam`)
    }
};
examScore("Shola", 80)
examScore("Ahmed", 60)
examScore("Howard", 40)

