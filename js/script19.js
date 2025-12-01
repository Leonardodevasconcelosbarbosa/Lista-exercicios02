const idade = Number(prompt("Digite a idade:"));

if (idade < 16) {
    alert("Não pode votar.");
} else if ((idade >= 16 && idade < 18) || idade > 70) {
    alert("Voto facultativo.");
} else {
    alert("Voto obrigatório.");
}
