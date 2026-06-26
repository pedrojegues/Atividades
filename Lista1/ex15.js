const input   = require("readline-sync")
let array = [
    {id: 1, produto: "linguiça", preco: 10.00},
    {id: 2, produto: "frango", preco: 8.00},
    {id: 3, produto: "carne de gado", preco: 15.00},
    {id: 4, produto: "peixe", preco: 12.00}
]
const produto = array.find((a) => a.id === 3);
console.log(`o produto é: ${produto.produto} e o preço é: ${produto.preco}`)

let produto2 = array.filter((a) => a.preco > 10);
console.log(`os produtos com preço maior que 10 são: ${produto2.map((p) => p.produto).join(", ")}`);

let produto3 = array.map((a) => a.produto);
console.log(`os produtos são: ${produto3.join(", ")}`);

let produto4 = array.forEach((a) => console.log(`o produto é: ${a.produto} e o preço é: ${a.preco}`));