async function displayMessage() {
    console.log("displaying message...")   //3 
    new Promise(resolve => setTimeout(resolve, 5000)) //4
    console.log("displayed message...") //5
}
console.log("before displayMessage()...")//1
displayMessage()//2
console.log("after displayMessage()...")//6

// if await is not there it will not wait for the time taking work 
// to complete and will continue with the next statement.