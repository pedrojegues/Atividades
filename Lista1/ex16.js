const input   = require("readline-sync")
let array = [
    {id: 1, nome: "pedro", nota: 0.00},
    {id: 2, nome: "murilo", nota: 4.00},
    {id: 3, nome: "mariane", nota: 5.00},
    {id: 4, nome: "eduarda", nota: 8.00}
]
let situacao = array.map((a) => ({
    ... a,
    situacao: a.nota >= 7 ? "aprovado" : "reprovado"
}))
console.log(`situação dos alunos: ${situacao.map((a) => `${a.nome} - ${a.situacao}`).join(", ")}`);