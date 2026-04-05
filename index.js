let lista = ["Mamae", "67", "9", "Paralelepipedo", "Albatroz", "11", "Mexirica", "AP-301", "2", "Danette"];

let numeros = [];
let palavras = [];

for (let i = 0; i < lista.length; i++) {

    let item = lista[i];
    let teste = Number(item);

    if (!isNaN(teste)) {
        numeros.push(teste);
    } else {
        palavras.push(item);
    }
}
for (let i = 0; i < numeros.length; i++) {
    for (let j = i + 1; j < numeros.length; j++) {

        if (numeros[i] > numeros[j]) {
            // troca
            let temp = numeros[i];
            numeros[i] = numeros[j];
            numeros[j] = temp;
        }
    }
}

for (let i = 0; i < palavras.length; i++) {
    for (let j = i + 1; j < palavras.length; j++) {

        if (palavras[i] > palavras[j]) {
            // troca
            let temp = palavras[i];
            palavras[i] = palavras[j];
            palavras[j] = temp;
        }
    }
}

console.log("Numeros em ordem crescente:");
console.log(numeros);

console.log("Palavras em ordem alfabetica:");
console.log(palavras);