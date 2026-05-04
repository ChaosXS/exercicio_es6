// 1. Criando o array de objetos com nome e nota [1]
const alunos = [
    { nome: 'João', nota: 8 },
    { nome: 'Maria', nota: 5.5 },
    { nome: 'Paulo', nota: 10 },
    { nome: 'Ana', nota: 4 },
    { nome: 'Lucas', nota: 6 }
];

// 2. Função que retorna apenas alunos com nota >= 6 [1]
// Aqui usamos o método .filter, que é uma função de array do ES6
const filtrarAlunosAprovados = (listaDeAlunos) => {
    return listaDeAlunos.filter(aluno => aluno.nota >= 6);
};

// Testando a função
const aprovados = filtrarAlunosAprovados(alunos);

console.log("Alunos aprovados:");
console.log(aprovados);