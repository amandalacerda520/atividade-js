const pessoas = [
    { nome: "Ana", idade: 17 },
    { nome: "Bruno", idade: 25 },
    { nome: "Carla", idade: 32 },
    { nome: "Jose", idade: 15 },
    { nome: "Eduardo", idade: 15}
];

function verificarIdade(lista) {
    for (let i = 0; i < lista.length; i++) {
        const pessoa = lista[i];
        if (pessoa.idade >= 18) {
            console.log(`${pessoa.nome} tem ${pessoa.idade} anos e pode entrar.`);
        } else {
            console.log(`${pessoa.nome} tem ${pessoa.idade} anos e não pode entrar.`);
        }
    }
}

verificarIdade(pessoas);
module.exports = pessoas;






