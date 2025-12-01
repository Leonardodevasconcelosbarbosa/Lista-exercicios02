const salario = Number(prompt("Digite o salário do funcionário:"));

var bonus;

if (salario > 2000) {
    bonus = salario * 0.10;   // 10%
} else {
    bonus = salario * 0.05;   // 5%
}

alert("O bônus é de R$ " + bonus.toFixed(2));
