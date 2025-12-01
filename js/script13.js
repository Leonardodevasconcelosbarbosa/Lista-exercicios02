const idade = Number(prompt("Digite a idade:"));
const sexo = prompt("Digite o sexo (M ou F):").toUpperCase();

if (sexo === "M") {
    if (idade >= 65) {
        alert("Pode se aposentar.");
    } else {
        alert("Não pode se aposentar.");
    }
} else if (sexo === "F") {
    if (idade >= 60) {
        alert("Pode se aposentar.");
    } else {
        alert("Não pode se aposentar.");
    }
} else {
    alert("Sexo inválido. Digite M ou F.");
}
