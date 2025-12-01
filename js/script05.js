const numero1 = Number(prompt("Digite o primeiro número inteiro:"));
const numero2 = Number(prompt("Digite o segundo número inteiro:"));

if (numero1 > numero2) {
    alert("O maior número é: " + numero1);
} else if (numero2 > numero1) {
    alert("O maior número é: " + numero2);
} else {
    alert("Os dois números são iguais.");
}