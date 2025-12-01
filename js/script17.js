const salarioMinimo = Number(prompt("Digite o valor do salário mínimo:"));
const salarioFuncionario = Number(prompt("Digite o salário do funcionário:"));

const quantidade = salarioFuncionario / salarioMinimo;

alert("O funcionário recebe " + quantidade + " salários mínimos.");
