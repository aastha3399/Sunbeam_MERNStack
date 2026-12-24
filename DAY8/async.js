async function displayMessage(){
    return "Hello World" 
}
console.log("before displayMessage()...")
const msg = displayMessage() // 2
console.log(msg) // 3
console.log("after displayMessage()...")
