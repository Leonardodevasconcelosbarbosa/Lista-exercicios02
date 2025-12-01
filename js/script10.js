const numero1 = Number(prompt("Digite o primeiro número:"));
const numero2 = Number(prompt("Digite o segundo número:"));
const numero3 = Number(prompt("Digite o terceiro número:"));

var numeros = [numero1, numero2, numero3];   // Coloca os números em um vetor
numeros.sort((a, b) => a - b); // Ordena em ordem crescente

alert("Os números em ordem crescente são: " + numeros);
