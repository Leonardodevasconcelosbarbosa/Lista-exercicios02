const nome = prompt("Digite o nome do aluno:");
const turno = prompt("Digite o turno (M para Matutino ou V para Vespertino ou N Nortuno):");

if (turno === "M") {
    alert("Bom dia, " + nome + "!");
} else if (turno === "V") {
    alert("Boa tarde, " + nome + "!");
} else {
    alert("Turno inválido. Digite M ou V.");
}
