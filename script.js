function sumar (num1 , num2){
let resultadoSum = num1 + num2
return resultadoSum
}

function multiplicar ( num1 , num2){
let resultadoMult = num1 * num2
return resultadoMult
}

function division (num1 , num2 ){
let resultadoDiv = num1 / num2
return resultadoDiv
}

function resta (num1 , num2){
let resultadoRes = num1 - num2
return resultadoRes
}

let operacion = prompt("Ingresa que tipo de operacion deseas realizar: ", "Division, Multiplicacion, Suma, Resta")

let num1 = parseFloat(prompt("Ingresa el primer nuemero"))
let num2 = parseFloat(prompt("Ingresa el segundo numero"))

if (operacion === "Multiplicacion"){
    multiplicar
console.log ("El restultado de la multiplicacion es" + resultadoMult)
}