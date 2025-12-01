const leia = require("readline-sync");
let salario = leia.questionFloat("Digite o seu salario:");
let adicionalNoturno = leia.questionFloat("Digite o seu adicional noturno:");
let horasExtras = leia.questionFloat("Digite suas horas extras:");
let descontos = leia.questionFloat("Digite seus descontos:");

let salarioliquido = salario + adicionalNoturno + (horasExtras * 5) - descontos;

console.log("Salario liquido foi:" +salarioliquido);