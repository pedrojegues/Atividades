const input   = require("readline-sync")
let n1 = input.questionInt(`qual o primeiro número?`);
let n2 = input.questionInt(`qual o segundo número?`)
function minimo(a, b){
    let minimo;
    if (a<b){
        minimo = a;
    }
    else if(a>b){
        minimo = b;
    };
    return minimo;
};
console.log(`o número mais pequeno é`, (minimo(n1, n2)))