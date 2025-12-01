const faltas = Number(prompt("Digite o número de faltas do aluno:"));

if (faltas > 15) {
    alert("Aluno reprovado por falta.");
} else {
    alert("Aluno em situação regular.");
}