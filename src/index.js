function alex() {
    console.log("Alex bom dia");
}
alex();

// function teste() {
function teste() {
    console.log("Mensagem A");
}

console.log("Mensagem B");

teste();

console.log("Mensagem C");

// function com 1 parâmetro saudacao(nome)
function saudacao(nome) {
    console.log("Olá, " + nome + "!");
}
saudacao("Alex");
saudacao("Janaia");
saudacao("Maria");

//function com 2 parâmetros Apresenta(name, idade) 
function Apresenta(name, idade) {
    console.log(name + " tem " + idade + " anos");
}

Apresenta("Alex", 36);
Apresenta("Janaia", 30);

// function com 5 parâmetros fullname(nome, sobrenome, cidade, bairro, rua)
function fullname(nome, sobrenome, cidade, bairro, rua) {
    console.log(nome + " " + sobrenome + " mora em " + cidade + ", bairro " + bairro + ", na rua " + rua);
    
}
fullname("Alex", "Macedo", "Rio Branco", "Tancredo Neves", "25 de Dezembro")


// function com 3 parâmetros apresentarPessoa(name, idade, cidade)
function apresentarPessoa(name, idade, cidade) {
    console.log(name + " tem " + idade + " anos e mora em " + cidade);
}

apresentarPessoa("Alex", 36, "Rio Branco");

// function com 4 parâmetros cadastrarProduto(nome, preco, categoria, quantidade)
function cadastrarProduto(nome, preco, categoria, quantidade) {
    console.log( "Produto: " + nome + "\nPreço:R$ " + preco + "\nCategoria: " + categoria +"\nEstoque: " + quantidade + " unidades"
    );
}

cadastrarProduto("Parafuso de rosca", 2, "Ferragens", 30);


// exemplo de função com 2 parâmetros verificar ALUNO (nome, nota)junto com estrutura de decisão if e else
function verificarALUNO(nome, nota) {
    if (nota >= 7) {
        console.log(nome + " aprovado. ")
        
    } else{
        console.log(nome + " reprovado. ");
    }
    
}
verificarALUNO("Alex", 8)
verificarALUNO("CARLOS", 5)

// exemplo de função com 2 parâmetros verificar ALUNO (nome, nota) junto com estrutura de decisão
//  if, else if e else
function verificarAluno(nome, nota) {

    if (nota >= 7) {
        console.log(nome + " aprovado.");

    } else if (nota >= 5) {
        console.log(nome + " está de recuperação.");

    } else {
        console.log(nome + " reprovado.");
    }

}
verificarAluno("Alex",6);
verificarAluno("Maria", 7);
verificarAluno("Jose", 2.4);

// exemplo de função com 2 parâmetros classificarIdade(nome, idade) junto com estrutura de decisão if, else if e else
function classificarIdade(nome, idade) {
   if (idade <= 12) {
      console.log(nome + "criança"); 
   } else if (idade <= 17) {
       console.log(nome + "Adolesente");
   } else {
       console.log(nome + "Adulto");
   }
}
classificarIdade("Alex", 10);
classificarIdade("Maria", 16);
classificarIdade("Jose", 25);

// exemplo de função com 2 parâmetros calcularDesconto(nome, valor)
//  junto com estrutura de decisão if, else if e else e operadores logicos && END e criaçao de variavel dentro do sistema


function calcularDesconto(nome, valor) {
    let valorFinal;

    if (valor >= 200) {
        valorFinal = valor - (valor * 0.15);

    } else if (valor >= 100 && valor < 200) {
        valorFinal = valor - (valor * 0.10);

    } else {
        valorFinal = valor;
    }

    console.log(nome + " pagará R$ " + valorFinal.toFixed(2));
}

// Chamadas da função
calcularDesconto("Alex", 200);
calcularDesconto("Carlos", 150);
calcularDesconto("Maria", 80);
