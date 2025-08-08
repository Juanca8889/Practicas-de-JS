let text1 = "Hola,";
let text2 = "JCGS";
let text3 =text1 + text2;
console.log(text1 + text2)

//longitud de la cadena
console.log(text1.length)
//Seleccionar un carácter específico
console.log(text1[0])
console.log(text1[4])
//UPPERCASE
console.log(text1.toUpperCase())
//LOWERCASE
console.log(text1.toLowerCase())

console.log(text3.replace("", "-"))

console.log(text3.includes("Hola")) // true

console.log(text2 == text1)

console.log(text1.length == text2.length) // false