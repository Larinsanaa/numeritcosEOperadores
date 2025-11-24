var total1 =  10 + 5 + 10;
var divisao = 200 / 5;
var modulo = 234567898763 % 3;

console.log(modulo);

var testNan = 'Isso é 100' / 2;
console.log(isNaN(testNan)); // isso nao é um número

//Começa por multiplicação e divisão, depois por soma e subtração.

var total1 = 20 + 5 * 2; // 30
var total2 = (20 + 5) * 2; // 50
var total3 = 20 / 2 * 5; // 50
var total4 = 10 + 10 * 2 + 20 / 2; // 40

var soma1 = 10 + 10 + 20 + 30 * 4 / (2 + 10);
console.log(soma1);

var x = 5;
console.log(x++); // 5
console.log(--x); // 5
console.log(++x); // 6
console.log(x--); // 6