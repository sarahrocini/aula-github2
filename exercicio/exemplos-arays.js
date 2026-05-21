
//Sarah Rocini
// //lista de exemplos arrays
//criando um array
let frutas = ["maçã", "banana", "laranja"];

console.log(frutas)


//criando um array de números
let numeros = [1, 2, 3, 4, 5];

console.log(numeros)


//Acessando elementos do array
let carros = ["Fusca", "Gol", "Palio"];

console.log(carros[0]);
console.log(carros[1]);


//Alterando os elementos do array
let cores = ["vermelho", "amarelo", "azul"];
cores[1] = "amarelo"
console.log(cores);


//Descobrindo o tamanho do array
let animais = ["cachorro", "gato", "coelho", "hamster", "papagaio", "peixe", "tartaruga", "cobra", "leão", "tigre"];
console.log(animais.length);


//Adicionando elementos ao final do array com push()
let paises = ["Brasil", "Argentina", "Chile"];
paises.push("Uruguai");
console.log(paises); 


//Removendo o último elemento do array com pop()
let cidades = ["São Paulo", "Rio de Janeiro", "Belo Horizonte"];
cidades.pop();
console.log(cidades); 


//Adicionando elementos ao início do array com unshift()
let coresPrimarias = ["vermelho", "verde"];
coresPrimarias.unshift("azul");
console.log(coresPrimarias); 


//Removendo o primeiro elemento do array com shift()
let frutasCitrica = ["limão", "laranja", "tangerina"];
frutasCitrica.shift();
console.log(frutasCitrica); 


//Mostrando todos os elementos do array com for
let animaisDomesticos = ["cachorro", "gato", "hamster"];
for (let i = 0; i < animaisDomesticos.length; i++) {
    console.log(animaisDomesticos[i]);
}