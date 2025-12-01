const codigo = Number(prompt("Digite o código do produto (1 a 4):"));
const quantidade = Number(prompt("Digite a quantidade comprada:"));

var preco;

if (codigo === 1) {
    preco = 2.00;
} else if (codigo === 2) {
    preco = 15.00;
} else if (codigo === 3) {
    preco = 1.50;
} else if (codigo === 4) {
    preco = 1.00;
} else {
    alert("Código inválido.");
    preco = null;
}

if (preco !== null) {
    const total = preco * quantidade;
    alert("Valor total a pagar: R$ " + total);
}
