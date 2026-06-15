const input   = require("readline-sync")
let num=input.questionInt(`diga um número? `);
let resultado=(num % 2 === 0) ? "par" : "impar"
console.log(`O número ${num} é ${resultado}`)

