const input   = require("readline-sync")
function executarOperacao(a, b, operacao) {
const resultado = operacao(a, b);
}
executarOperacao (a , b , (a , b ) => a / b ) ; 
executarOperacao (a , b , (a , b ) => a * b ) ; 
executarOperacao (a , b , (a , b ) => a + b ) ; 
executarOperacao (a , b , (a , b ) => a - b ) ;
console.log(`os resultados são: ${executarOperacao}`);