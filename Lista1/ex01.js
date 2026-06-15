const input   = require("readline-sync")
let Celcius=input.questionInt(`Quantos Graus está fazendo hoje? `);
let F = Celcius * 1.8 + 32;
console.log(`hoje está fazendo ${Celcius}C° ou ${F}F°`)
