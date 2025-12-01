const nome = prompt("Digite o nome do aluno:");
const nota = Number(prompt("Digite a nota do aluno:"));

if (nota >= 7) {
    alert(nome + " está aprovado(a).");
} else {
    alert(nome + " está em recuperação.");
}
