let alunos = [
    "Ana",
    "João",
    "Isabela",
    "Gustavo",
    "Laura",
    "Lucas",
    "Sofia",
    "Carlos",
    "Julya",
    "Gabriel"
];

// 1 - Verificar se um aluno existe
console.log(alunos.includes("Isabela"));

// 2 - Encontrar posição de um aluno
console.log(alunos.indexOf("Gustavo"));

// 3 - Criar uma parte da lista
let parte = alunos.slice(0, 5);
console.log(parte);

// 4 - Remover aluno
alunos.splice(2, 1);
console.log(alunos);

// 5 - Inserir aluno
alunos.splice(2, 0, "Beatriz");
console.log(alunos);

// 6 - Ordenar alunos
alunos.sort();
console.log(alunos);

// 7 - Inverter lista
alunos.reverse();
console.log(alunos);

// 8 - Exibir lista como texto
console.log(alunos.join(", "));