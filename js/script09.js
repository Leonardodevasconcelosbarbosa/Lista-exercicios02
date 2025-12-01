const mes = prompt("Digite o nome de um mês:");

if (mes === "janeiro" || mes === "março" || mes === "maio" || mes === "julho" || 
    mes === "agosto" || mes === "outubro" || mes === "dezembro") {

    alert("Este mês possui 31 dias.");

} else if (mes === "abril" || mes === "junho" || mes === "setembro" || mes === "novembro") {

    alert("Este mês possui 30 dias.");

} else if (mes === "fevereiro") {

    alert("Fevereiro possui 28 dias (ou 29 em anos bissextos).");

} else {
    alert("Mês inválido.");
}
