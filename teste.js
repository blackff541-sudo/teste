// crescente.js

function ordenarCrescente(vetor) {
    let [a, b, c] = vetor;

    if (a > b) [a, b] = [b, a];
    if (b > c) [b, c] = [c, b];
    if (a > b) [a, b] = [b, a];

    return `Os números em ordem crescente são: ${a}, ${b}, ${c}`;
}

// Definindo o vetor com 3 valores inteiros
let vetor = [15, 3, 9];

// Enviando o vetor para a função e exibindo o resultado
console.log(ordenarCrescente(vetor));
''