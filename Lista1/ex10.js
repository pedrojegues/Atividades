const input   = require("readline-sync")
let texto = input.question(`digite um texto?`);
let letra = input.question(`qual letra você deseja contar?`)
function contador(a, b){
    let resultados = 0;
    for(let i=0; i<a.length; i++){
        if(b===a[i]){
            resultados++;
        }
    }
    return resultados;
}
console.log(`O texto possui `, contador(texto, letra), ` letras `, letra)