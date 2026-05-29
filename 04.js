let temp = parseFloat(prompt("Informe a temperatura:"));
let opcao = prompt("Qual conversão deseja? Digite 'C' (Celsius para Fahrenheit) ou 'F' (Fahrenheit para Celsius):").toUpperCase();

if (opcao === 'C') {
    let resF = (temp * 9 / 5) + 32;
    alert(`Resultado: ${resF} °F`);
} else if (opcao === 'F') {
    let resC = (temp - 32) * (5 / 9);
    alert(`Resultado: ${resC.toFixed(2)} °C`);
} else {
    alert("Opção inválida!");
}