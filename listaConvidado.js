let convidados = ["Ana", "Carlos", "Beatriz", "Daniel", "Emília"];
let nomeParaVerificar = "Carlos";

console.log("Verificando convite para: " + nomeParaVerificar);

if (convidados.includes(nomeParaVerificar)) {
    console.log("Pode entrar, você é convidado VIP!");
} else {
    console.log("Desculpe, seu nome não está na lista.");
}

console.log("Total de convidados cadastrados: " + convidados.length);