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
   
        // Verifica se já foram inseridos dois números.
        if (valores.length == 2) {

            // Localiza o botão.
            const botao = document.getElementById("botao_media");

            // Altera o texto do botão para Calcular.
            botao.textContent = "Calcular";
        }
        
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
    
    // Altera o texto do botão para Inserir.
    botao_media.textContent = "Inserir";
}

// Já foi declarado na linha 46
// Cria um array vazio para armazenar os dois números digitados.
//let valores = [];

// Declara a função que será executada ao clicar no botão.
function calcularMaior() {

    // Localiza o elemento <input> pelo id e guarda o elemento na variável input.
    const input = document.getElementById("input_maior");

    // Localiza o elemento onde será exibido o resultado.
    const resultado = document.getElementById("resultado_maior");

    // Verifica se o campo input está vazio.
    if (input.value === "") {

        // Exibe uma mensagem pedindo que o usuário digite um número.
        resultado.textContent = "Digite um número.";

        // Encerra a execução da função.
        return;
    }

    // Converte o valor digitado no input de texto para número.
    const valor = Number(input.value);

    // Adiciona o número digitado ao array valores.
    valores.push(valor);

    // Limpa o campo input depois de armazenar o número.
    input.value = "";

    // Verifica se ainda não foram digitados os dois números.
    if (valores.length < 2) {

        // Altera o placeholder para solicitar o segundo número.
        input.placeholder =
            "Digite o " + (valores.length + 1) + "º número";

        // Mostra o número que já foi digitado.
        resultado.textContent =
            "Valor digitado: " + valores.join(" e ");

        // Localiza o botão.
        const botao = document.getElementById("botao_maior");

        // Altera o texto do botão para Calcular.
        botao.textContent = "Calcular";

        // Encerra a função e espera o usuário clicar novamente.
        return;
    }

    // Declara a variável que armazenará o maior número.
    let maior;

    // Compara o primeiro número do array com o segundo.
    if (valores[0] > valores[1]) {

        // Se o primeiro for maior, guarda o primeiro em maior.
        maior = valores[0];

    } else {

        // Caso contrário, guarda o segundo em maior.
        maior = valores[1];
    }

    // Exibe os dois números digitados e informa qual é o maior.
    resultado.textContent =
        "O maior valor entre " +
        valores.join(" e ") +
        " é " +
        maior +
        ".";

    // Esvazia o array para permitir um novo cálculo.
    valores = [];

    // Volta o placeholder para solicitar o primeiro número.
    input.placeholder = "Digite o 1º número";

    // Altera o texto do botão para Inserir.
    botao_maior.textContent = "Inserir";

}


// Declara a função responsável por calcular o quadrado de um número.
function calcularQuadrado() {

    // Localiza o elemento input pelo seu ID e armazena o elemento na variável input.
    const input = document.getElementById("input_quadrado");

    // Localiza o elemento onde o resultado será exibido.
    const resultado = document.getElementById("resultado_quadrado");

    // Verifica se o usuário deixou o campo vazio.
    if (input.value === "") {

        // Exibe uma mensagem solicitando que o usuário digite um número.
        resultado.textContent = "Digite um número.";

        // Encerra a execução da função.
        return;
    }

    // Converte o valor digitado no input de texto para número.
    const valor = Number(input.value);

    // Multiplica o número por ele mesmo e armazena o resultado.
    const quadrado = valor * valor;

    // Exibe o número digitado e o seu quadrado.
    resultado.textContent =
        "O quadrado de " + valor + " é " + quadrado + ".";

    // Limpa o campo input depois do cálculo.
    input.value = "";

    // Volta o placeholder para solicitar um número.
    input.placeholder = "Digite um número";
}