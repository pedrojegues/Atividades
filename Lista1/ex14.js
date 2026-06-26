const input   = require("readline-sync")
let num=[1,2,3,4,5,6,7,8,9,10];
console.log(`o vetor original é: ${num}`);
function reverter(a){
    let resultado = [];
    for(let i=a.length-1; i>=0; i--){
        resultado.push(a[i]);
    }
    return resultado;
}
console.log(`o vetor invertido é: ${reverter(num)}`);