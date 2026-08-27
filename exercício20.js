let produtos = [
    "Arroz",
    "Feijão",
    "Macarrão",
    "Leite",
    "Café",
    "Açúcar"
];

console.log(produtos.includes("Café"));

console.log(produtos.indexOf("Café"));

let copia = produtos.slice(0, 3);
console.log(copia);

produtos.splice(3, 1);
console.log(produtos);

let texto = produtos.join(", ");
console.log(texto);