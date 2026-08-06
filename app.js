




/*Criar uma função que recebe três números como parâmetros e retorna a média deles.

Criar uma função que recebe dois números como parâmetros e retorna o maior deles.

Criar uma função que recebe um número como parâmetro e retorna o resultado da multiplicação desse número por ele mesmo*/

//Criar uma função que exibe "Olá, mundo!" no console.
console.log("Olá, mundo!");

//Criar uma função que recebe um nome como parâmetro e exibe "Olá, [nome]!" no console.
let nome = prompt("Como você se chama?");
console.log("Olá, "+nome+"!");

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

function calcularMédia() {

    while (cont<3){
    const valor = Number(document.getElementById("valor-1").value);
    let total = total + valor
    }

    const resultado = document.getElementById("resultado-1");

    if (document.getElementById("valor-1").value === "") {
        resultado.textContent = "Digite um número.";
        return;
    }

    resultado.textContent = valor;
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