const input   = require("readline-sync")
let total=0
for(i=0; i<=50; i++){
    if(i%2===0){
        total+=i;
    }
}
console.log(`${total}`)