//demo1.js
function f1() {
    console.log("Inside f1")
}
function f2(){
    return "sunbeam"
}

f1()
console.log(f2())

//demo2.js
function add(n1=0, n2=0, n3=0, n4=0){
    console.log(`Addition - ${n1+n2+n3+n4}`)
}
add()                   //0
add(10)                 //10
add(10, 20)             //30
add(10, 20, 30)         //60
add(10, 20, 30, 40)     //100
add(10, 20, 30, 40, 50) //100

//higher oredr function
function higherOrderFunction(fn) {
  fn()
}
function f1() {
  console.log("Inside f1")
}
function f2() {
  console.log("Inside f2")
}
function f3() {
  console.log("Inside f3")
}
higherOrderFunction(f1)
higherOrderFunction(f2)
higherOrderFunction(f3)

//Callback function
function add(n1, n2) {
  return n1 + n2
}

function sub(n1, n2) {
  return n1 - n2
}

function mul(n1, n2) {
  return n1 * n2
}

function div(n1, n2) {
  return n1 / n2
}

function arithmeticExecuter(fn, n1, n2) {
  const res = fn(n1, n2)
  console.log(`Result - ${res}`)
}
arithmeticExecuter(add, 20, 10)
arithmeticExecuter(sub, 20, 10)
arithmeticExecuter(mul, 20, 10)
arithmeticExecuter(div, 20, 10)
