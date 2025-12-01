const quantidade = Number(prompt("Digite a quantidade de maçãs compradas:"));

var preco;

if (quantidade < 12) {
    preco = 0.50;   // preço por unidade
} else {
    preco = 0.40;   // preço por unidade
}

const total = quantidade * preco;

alert("Valor total a pagar: R$ " + total);