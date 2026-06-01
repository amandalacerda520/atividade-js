let velocidade = 90;
let limite = 80;

console.log("Velocidade registrada: " + velocidade + " km/h");
console.log("Limite da via: " + limite + " km/h");

if (velocidade > limite) {
    let excesso = velocidade - limite;

    console.log("Você foi multado por excesso de velocidade!");
    console.log("Você ultrapassou o limite em " + excesso + " km/h.");
} else {
    console.log("Velocidade permitida. Boa viagem!");
}