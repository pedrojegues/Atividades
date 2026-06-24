const input   = require("readline-sync")
let numero = 0;
for(i=0; i<101; i++){
    console.log(`${numero}`)

    const conta=(numero%5==0 && numero%3==0)
    if(conta){
           console.log(`FizzBuzz`)   
       }
      
    else if(numero%3==0){
        console.log(`fizz`)
    }

    else if(numero%5==0){
        console.log(`Buzz`)
    }

    numero = numero+1
}
