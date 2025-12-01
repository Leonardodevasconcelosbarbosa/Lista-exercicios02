const n1 = Number(prompt("Digite o primeiro número:"));
const n2 = Number(prompt("Digite o segundo número:"));
const n3 = Number(prompt("Digite o terceiro número:"));

const media = (n1 + n2 + n3) / 3;

alert("Média: " + media.toFixed(2));

if (media >= 7) {
    alert("Aprovado");
} else {
    alert("Reprovado");
}
