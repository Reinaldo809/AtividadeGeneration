const leia = require("readline-sync");

let salario = leia.questionFloat("Digite o salario atual: R$");
let abono = leia.questionFloat("Digite o valor do abono: R$");

let novosalario = salario + abono;

console.log("Novo salario: R$" + novosalario.toFixed(2));

