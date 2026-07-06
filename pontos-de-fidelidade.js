function calcularPontos(compras) {
    const multiplicadores = {
        "eletrônico": 3,
        "livro": 2,
        "alimento": 1
};

let totalPontos = 0;

for (const compra of compras) {
    const { valor, categoria } = compra;

    // Compras abaixo de R$ 10 não geram pontos
    if (valor < 10) continue;

    const basePontos = Math.floor(valor / 10);
    const multiplicador = multiplicadores[categoria] || 1;
    const pontosCompra = basePontos * multiplicador;

    totalPontos += pontosCompra;
}


if (totalPontos > 100) {
    totalPontos += Math.floor(totalPontos * 0.2);
}

    return totalPontos;
}

// Exemplo de uso
const compras = [
    { valor: 100, categoria: "eletrônico" },
    { valor: 5, categoria: "alimento" },
    { valor: 50, categoria: "livro" },
    { valor: 35, categoria: "alimento" }
];

console.log(calcularPontos(compras));