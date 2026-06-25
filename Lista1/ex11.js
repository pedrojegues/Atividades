const input   = require("readline-sync")
let idade=input.questionInt(`qual sua idade? `);
let pode
function podevotar(a){
    if (a>=16){
        pode="pode votar"
    }
    else if(a<16){
        pode="não pode votar"
    }
    return pode;
}
console.log(podevotar(idade));