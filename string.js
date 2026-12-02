// let textstring = " Hello World "
// //methods
// /*toUpperCase
//  *toLowerCase 
//  trim
// */
// let textString = "Hello World"
// let caps = textstring.toUpperCase()
// let lows = textstring.toLowerCase()
// let fullen = textstring.length
// let trimmed = textstring.trim()
// let trimmendLen = trimmed.length
// let trimmedLen = trimmed.length
// let searchStr = textstring.includes("Hello")
// console.log(searchStr)
// console.log(caps)
// console.log(lows)
// console.log(fullen)
// console.log(trimmed)
// console.log(trimmedLen)

// // let firstName = "Razaq"
// // let lastName = "Jack"
// // const fullName = firstName + lastName
// // let sentence =  `Her first name is ${firstName} and her last name is ${lastName}`
// // console.log(fullName)
// // console.log(sentence)

// // let firstName = "Joe"
// // let lastName = "Biden"
// // const fullName = firstName + lastName
// // let course = "JavaScript"
// // let tutorName = "Esther"
// // let sentence = `My name is ${firstName} and i just started taking ${course}, i am being taught by ${tutorName}`
// // console.log(fullName)
// // console.log(sentence)

// let signUpPassword = "Hsello12345 "
// let savedPassword = signUpPassword.trim()
// let signInPassword = "Hsello12345 "
// if(savedPassword === signInPassword) {
//     console.log("Success")
// }else{
//     console.log("Failed")
// }

// // console.log(includes)
// // console.log(startsWith)
// // console.log(endsWith)
// // console.log(indexWord)
// // console.log(indexLast)
 

// const fullName = "Abdul Razaq Olufeko"

// let slicedFullName = fullName.slice(0, 6)
// let slicedEnd = fullName.slice(-7)
// let slicedMiddle = fullName.slice(6)
// let subFullName = fullName.substring(6, 12)
// console.log(slicedFullName)
// console.log(slicedEnd)
// console.log(slicedMiddle)
// console.log(subFullName)

// let article = "Esther is a woman, Esther loves reading , Esther can teach"
// let replacing = article.replace("Esther", "She")
// let replacingAll = article.replaceAll("Esther",  "She")
// let cutString = article.slice(19)
// let replaceSome = cutString.replaceAll("Esther", "She")
// console.log(replaceSome)
// console.log(replacing)
// console.log(replacingAll)

// let christmasCheer = "Ho"
// let repeatCheer = christmasCheer.repeat(3)
// console.log(repeatCheer)


// //split , join concat
// const myFullName = "Esther Uzoma Ogbu" 
// let commaSplit = myFullName.split(",")
// let spaceSplit = myFullName.split(" ")
// let dashSplit = myFullName.split("-")
// console.log(commaSplit)
// console.log(spaceSplit)
// console.log(dashSplit)


// let newString  = "She is a nice girl but she can be mean sometimes"
// let splitString  = newString.split(" ")
// let joinString = splitString.join("-")
// console.log(joinString)
// console.log(splitString)  

// let palidromeWord = "madam"
// let reverseString = palidromeWord.split("").reverse().join("")

// if(palidromeWord === reverseString){
//     console.log("This is a palidrome")
// }else{
//     console.log("This is not a palidrome")
// }
// console.log(reverseString)

function palidrome(Word) {
    let reverse = Word.split("").reverse().join() 
    
    if (Word === reverse){
        console.log("This is a palidrome")
    }else{
        console.log("This is not a palidrome")
    }
    console.log(reverse)

}    

// Section 
const myName = "Chidinma Okafor"
let dashSplit = myName.split("-")
console.log(dashSplit)

const word = "javascript"
console.log(word.toUpperCase())
console.log(word.length)

const city = "Lagos"
console.log(city.charAt(0))
console.log(city.at(-1))

const tech = "Welcome to TechCrush"
console.log(tech.includes("Tech"))

const file = "resume.pdf"
console.log(file.startsWith("cv"))
console.log(file.endsWith(".pdf"))

const phrase = "I love Coding"
console.log(phrase.indexOf("love"))

let christmasCheer = "Ha"
let repeatCheer = christmasCheer.repeat(3)
console.log(repeatCheer)

const text = "JavaScript"
let slicedText = text.slice(0, 4)
let subText = text.substring(4, 10)
console.log(slicedText)
console.log(subText)

const email = "Esther.Ogbu@Gmail.COM"
console.log(email.toLowerCase())

const userName = "Ngozi Adeaze Bello"
let names = userName.split(" ")
let firstName = names.at(0)
let lastNamee = names.at(-1)
const fullName = firstName.toLowerCase() +"_"+ lastNamee.toLowerCase
console.log(fullName)

const message = "I am a fronted developer"
let replace = message.replace("fronted, frontend")
console.log(replace)

const phone = "0803-123-4567"
let replaceAll = phone.replaceAll("-","")
console.log(replaceAll)

const sentence = "Backend development is fun"
let words = sentence.split(" ")
let count = words.length
console.log(count)


let woord = "Hello"
let reverseString = woord.split("").reverse().join("")
console.log(reverseString)

const lower = "nigeria"
let upper = lower.charAt(0).toUpperCase() + lower.slice(1)
console.log(upper)

function palidrome(Level) {
    let reverse = Level.split("").reverse().join() 
    
    if (Level === reverse){
        console.log("true")
    }else{
        console.log("false")
    }
    console.log(reverse)

}    