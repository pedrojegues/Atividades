const input   = require("readline-sync")
    let num1=input.questionInt(`qual o primeiro numero? `);
    let num2=input.questionInt(`qual o segundo numero? `);
    function soma(a,b){
        return a+b;
    }
    function subtracao(a,b){
        return a-b;
    }
    function multiplicacao(a,b){
        return a*b;
    }
    function divisao(a,b){
        if(b==0){
            return "não é possivel dividir por 0"
        }
        else{
            return a/b;
        }
    }
    function calcular(a,b,c){
        if(c==1){
            return soma(a,b);
        }
        else if(c==2){
            return subtracao(a,b);
        }
        else if(c==3){
            return multiplicacao(a,b);
        }
        else if(c==4){
            return divisao(a,b);
        }
    }
    let operacao=input.questionInt(`qual operação deseja fazer? 1-soma 2-subtração 3-multiplicação 4-divisão `);
    console.log(calcular(num1,num2,operacao));