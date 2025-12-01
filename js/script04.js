const idade = Number(prompt("Digite a idade:"));

if (idade >= 0 && idade <= 12) {
    alert("Criança");
} else if (idade >= 13 && idade <= 17) {
    alert("Adolescente");
} else if (idade >= 18 && idade <= 59) {
    alert("Adulto");
} else if (idade >= 60) {
    alert("Idoso");
} else {
    alert("Idade inválida.");
}
