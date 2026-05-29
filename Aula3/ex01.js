const input = require("readline-sync");
const aluno = { nome: "pedro", idade: 16, curso: "desenvolvimento de sistemas" }
let cidade = "catanduvas"
console.log(aluno.nome)
console.log(aluno.idade)
console.log(aluno.curso)
console.log(cidade)
input.question(`Qual é a cidade?`)
console.log(`${cidade}`)