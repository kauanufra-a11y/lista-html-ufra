let maiores = 0;
let menores = 0;

while (true) {
    let nome = prompt("Informe o nome (ou digite 'sair' para encerrar):");
    if (nome.toLowerCase() === 'sair') break;

    let idade = parseInt(prompt(`Informe a idade de ${nome}:`));

    if (idade >= 18) {
        maiores++;
    } else {
        menores++;
    }
}

let resultadoIdades = `Total de Maiores de Idade (>= 18): ${maiores}\nTotal de Menores de Idade (< 18): ${menores}`;
alert(resultadoIdades);
console.log(resultadoIdades);