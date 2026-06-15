const input   = require("readline-sync")
let altura=input.questionInt(`Qual a altura do triangulo? `);
let base=input.questionInt(`Qual o tamanho da base do triangulo? `);
let perimetro= (altura*2) + base
let area= (altura*base)/2
console.log(`a area do triangulo é ${area}m² e o perimetro é ${perimetro}m`)
