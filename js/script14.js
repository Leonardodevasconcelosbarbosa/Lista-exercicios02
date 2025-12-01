const peso = Number(prompt("Digite seu peso (kg):"));
const altura = Number(prompt("Digite sua altura (m):"));

const imc = peso / (altura * altura);
var classificacao;

if (imc < 18.5) {
    classificacao = "Abaixo do peso";
} else if (imc < 25) {
    classificacao = "Peso normal";
} else if (imc < 30) {
    classificacao = "Sobrepeso";
} else if (imc < 35) {
    classificacao = "Obesidade grau I";
} else if (imc < 40) {
    classificacao = "Obesidade grau II";
} else {
    classificacao = "Obesidade grau III";
}

alert("Seu IMC é: " + imc);
alert("Classificação: " + classificacao);
