let usuarioCadastrado = "admin";
let senhaCadastrada = "1234";

let usuarioDigitado = "admin";
let senhaDigitada = "9999";

if (
    usuarioDigitado === usuarioCadastrado &&
    senhaDigitada === senhaCadastrada
) {
    console.log("Login efetuado com sucesso!");
} else {
    console.log("Usuário ou senha incorretos.");
}