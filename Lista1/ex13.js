const input   = require("readline-sync")
let inicio=input.questionInt(`qual o inicio da tabuada? `);
let fim=input.questionInt(`qual o fim da tabuada? `);
function range(a,b){
    let resultado = [];
    for(let i=a; i<=b; i++){
        resultado.push(i);
    }
    return resultado;
}
function soma(a){
    let total = 0;
    for(let i=0; i<a.length; i++){
        total += a[i];
    }
    return total;
}
const numeros = range(inicio,fim);
console.log(`a soma dos numeros de ${inicio} a ${fim} é: ${soma(numeros)}`);