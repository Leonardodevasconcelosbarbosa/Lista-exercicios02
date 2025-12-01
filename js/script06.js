const numero1 = Number(prompt("Digite a primeira nota:"));
const numero2 = Number(prompt("Digite a segunda nota:"));
const numero3 = Number(prompt("Digite a terceira nota:"));

const media = (numero1 + numero2 + numero3) / 3;

if (media >= 7) {
    alert("Aprovado! Média: " + media);
} else {
    alert("Reprovado! Média: " + media);
}
