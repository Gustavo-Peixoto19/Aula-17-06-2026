let nome = prompt("Digite o seu nome");
let nota1 = parseFloat(prompt("Digite a nota 1"));
let nota2 = parseFloat(prompt("Digite a nota 2"));
let nota3 = parseFloat(prompt("Digite a nota 3"));

let media = (nota1 + nota2 + nota3) / 3;

if(media > 7){
    alert(`
    Aluno: ${nome} 
    Nota 1: ${nota1}
    Nota 2: ${nota2}
    Nota 3: ${nota3}
    Média: ${media}
    Parabens você está aprovado
    `);
} else if (media < 7){
    alert(`
    Aluno: ${nome} 
    Nota 1: ${nota1}
    Nota 2: ${nota2}
    Nota 3: ${nota3}
    Média: ${media}
    Parabens você está reprovado
    `);
}





