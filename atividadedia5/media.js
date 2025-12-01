const leia = require("readline-sync");

let n1 = leia.questionFloat("Digite sua nota 1:");
let n2 = leia.questionFloat("Digite sua nota 2:");
let n3 = leia.questionFloat("Digite sua nota 3:");
let n4 = leia.questionFloat("Digite sua nota 4:");

let media = (n1 + n2 + n3 + n4)/4;
console.log("A sua media foi: " + media);