let numFat = parseInt(prompt("Informe um número inteiro para calcular o fatorial:"));
let fatorial = 1;

for (let i = 1; i <= numFat; i++) {
    fatorial *= i;
}

alert(`O fatorial de ${numFat} é: ${fatorial}`);