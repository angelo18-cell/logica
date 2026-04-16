const tela = require('prompt-sync')()

//Declarando as váriaveis
let nome:string
let idade:number

//setando os valores
nome = tela('Qual é o seu nome? ')
idade = number(tela('Qual é a sua idade? '))

//saida das informações
console.log("Nome: "+nome+" idade: "+idade)


