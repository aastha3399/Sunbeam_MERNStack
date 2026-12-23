async function displayMessage() {
    console.log("displaying message...")   //3 
    await new Promise(resolve => setTimeout(resolve, 5000)) //4
    console.log("displayed message...") //6
}
console.log("before displayMessage()...")//1
displayMessage()//2
console.log("after displayMessage()...")//5