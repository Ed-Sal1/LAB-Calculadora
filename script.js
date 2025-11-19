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

let operacion = prompt("Ingresa que tipo de operacion deseas realizar: ", "division, multiplicacion, suma, resta")

let num1 = parseFloat(prompt("Ingresa el primer nuemero"))
let num2 = parseFloat(prompt("Ingresa el segundo numero"))

if (operacion === "multiplicacion"){
    console.log("El produtco es: " + multiplicar(num1 ,num2))
}
else if (operacion === "divison"){
    console.log("El cociente es: " + division(num1 , num2))
}
else if (operacion === "suma"){
    console.log("La suma es: " + sumar(num1 , num2))
}
else if (operacion === "resta"){
    console.log("La resta es: " + resta(num1 , num2))
}
else (console.log("Revisa que hayas escrito bien la operacion como se indica en los ejemplos (División, Multiplicación, Suma, Resta)"))
