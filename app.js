/*

Criar uma função que recebe dois números como parâmetros e retorna o maior deles.

Criar uma função que recebe um número como parâmetro e retorna o resultado da multiplicação desse número por ele mesmo

//Criar uma função que exibe "Olá, mundo!" no console.
console.log("Olá, mundo!");

//Criar uma função que recebe um nome como parâmetro e exibe "Olá, [nome]!" no console.
let nome = prompt("Como você se chama?");
console.log("Olá, "+nome+"!");
*/

//Criar uma função que recebe um número como parâmetro e retorna o dobro desse número.

// Declara a função que será executada ao clicar no botão "Calcular".
function calcularDobro() {

    // Obtém o valor digitado no campo com id "input_dobro",
    // converte o texto para número e armazena na constante "valor".
    const valor = Number(document.getElementById("input_dobro").value);

    // Obtém o elemento HTML onde o resultado será exibido
    // e armazena sua referência na constante "resultado".
    const resultado = document.getElementById("resultado_dobro");

    // Verifica se o campo de entrada está vazio.
     if (document.getElementById("input_dobro").value === "") {

        // Caso o campo esteja vazio, exibe uma mensagem ao usuário.
        resultado.textContent = "Digite um número.";

        // Encerra a execução da função para que o restante do código
        // não seja executado.
        return;
    }

    // Atualiza o conteúdo do elemento de resultado com o valor informado.
    resultado.textContent = ("O dobro de "+ valor +" é " + (valor * 2) + ".");
    input_dobro.value = "";

}

// Criar uma função que recebe três números como parâmetros e retorna a média deles.
let valores = [];

function calcularMedia() {

    // Pega o valor digitado
    const input = document.getElementById("input_media");
    const valor = Number(input.value);

    // Pega o campo onde será exibido o resultado
    const resultado = document.getElementById("resultado_media");

    // Verifica se o usuário digitou alguma coisa
    if (input.value === "") {
        resultado.textContent = "Digite um número.";
        return;
    }

    // Adiciona o número ao array
    valores.push(valor);

    // Limpa o input
    input.value = "";

    // Verifica quantos números já foram digitados
    if (valores.length < 3) {

        input.placeholder =
            "Digite o " + (valores.length + 1) + "º número";
        input.value = "";
        resultado_media.textContent =
            "Valores digitados: " + valores.join(" + ");

        return;
    }

    // Soma os três números
    const total =
        valores[0] +
        valores[1] +
        valores[2];

    // Calcula a média
    const media = total / 3;

    // Exibe os valores e a média
    resultado_media.textContent =
        "Os valores " +
        valores.join(" + ") +
        " têm média " +
        media.toFixed(1) +
        ".";

    // Limpa o array para permitir um novo cálculo
    valores = [];

    // Volta o placeholder para o primeiro número
    input.placeholder = "Digite o 1º número";
}




function exibeMaior() {
    const valor = Number(document.getElementById("valor-1").value);
    const resultado = document.getElementById("resultado-1");

    if (document.getElementById("valor-1").value === "") {
        resultado.textContent = "Digite um número.";
        return;
    }

    resultado.textContent = valor;
}

function calcularQuadrado() {
    const valor = Number(document.getElementById("valor-1").value);
    const resultado = document.getElementById("resultado-1");

    if (document.getElementById("valor-1").value === "") {
        resultado.textContent = "Digite um número.";
        return;
    }

    resultado.textContent = valor;
}