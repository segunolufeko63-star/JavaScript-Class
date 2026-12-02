const userName = "Razaq"
const password = "1234"

if(userName==="Razaq" && password==="1234") {
    console.log("Login succesful");
} else if(userName === "Esther" && password !== "1234") {
    console.log("Invalid Password");
} else if (userName !== "Razaq" && password === "1234") {
    console.log("Invalid UserName");
} else {
    console.log("Login Failed");
}


const pin = "1999"

if(pin==="1999") {
    console.log("Transaction succesfull")
} else {
    console.log("Transaction failed")
}
