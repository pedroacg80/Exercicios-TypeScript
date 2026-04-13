// Crie uma função mostrarAluno que recebe um Aluno e retorna:
// "Nome: X, Idade: Y"

type Aluno = {
    nome: string;
    idade: number;
}

const Pedro: Aluno = 
    {nome:"Pedro", idade: 17}
;

function mostrarAluno(Aluno: Aluno){
    return ("Nome " + Aluno.nome + ", Idade " + Aluno.idade);
}

console.log(mostrarAluno(Pedro));

