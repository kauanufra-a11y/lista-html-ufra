let soma = 0;
let contador = 0;
let maior = -Infinity;
let menor = Infinity;

while (true) {
    let valor = parseInt(prompt("Informe um número inteiro (Digite 0 para parar):"));

    if (valor === 0) break;
    if (isNaN(valor)) continue; // Ignora se o usuário digitar algo que não seja número

    soma += valor;
    contador++;
    if (valor > maior) maior = valor;
    if (valor < menor) menor = valor;
}

if (contador > 0) {
    let media = soma / contador;
    let resultadoEstat = `Soma: ${soma}\nMédia: ${media}\nMaior número: ${maior}\nMenor número: ${menor}`;

    alert(resultadoEstat);
    console.log(resultadoEstat);
} else {
    alert("Nenhum número válido foi digitado.");
}