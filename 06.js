let n = parseInt(prompt("Informe um número limite (N):"));
let primos = [];

for (let i = 2; i <= n; i++) {
    let isPrimo = true;
    for (let j = 2; j <= Math.sqrt(i); j++) {
        if (i % j === 0) {
            isPrimo = false;
            break;
        }
    }
    if (isPrimo) primos.push(i);
}

alert(`Primos entre 1 e ${n}: (veja o console para detalhes)`);
console.log(`Números primos entre 1 e ${n}:`, primos.join(", "));