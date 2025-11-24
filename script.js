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

var idade = 29;
var somaIdade = 5;
console.log(somaIdade + idade); //34 soma

var idade = '29';
var somaIdade = 5;
console.log(+idade + somaIdade); //34 soma

var idade = '29';
var somaIdade = 5;
console.log(idade + somaIdade); //295 concatena

// Atividade****

// Qual o resultado da seguinte expressão?
var total = 10 + 5 * 2 / 2 + 20;
console.log(total); //35

// Crie duas expressões que retornem NaN
var expressao1 = 'Teste' / 2;
var expressao2 = 'Teste' - 2;
console.log(expressao1, expressao2);

// Somar a string '200' com o número 50 e retornar 250
var soma = +'200' + 50;
console.log(soma); //250

// Incremente o número 5 e retorne o seu valor incrementado
var numero = 5;
console.log(++numero); // 6

// Como dividir o peso por 2?
var numero = + '80' / 2;
var unidade = 'kg';
var peso = numero + unidade; // '80kg'

console.log(peso);