let num = parseInt(prompt("Informe um número inteiro:"));
let isPrimo = num > 1;

for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
        isPrimo = false;
        break;
    }
}

alert(isPrimo ? `${num} é um número primo.` : `${num} NÃO é um número primo.`);