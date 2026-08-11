const prompt = require('prompt-sync')();

function piramideNumerica() {
    let numero = Number(prompt("digite um numero: "))

    for (let i = 1; i <= numero; i++) {
        let linha = ""

        for (let j = 1; j <= i; j++) {
            linha += j


            console.log(linha)
        }
    }
}
piramideNumerica();