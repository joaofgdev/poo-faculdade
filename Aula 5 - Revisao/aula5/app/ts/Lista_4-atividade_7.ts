class Aluno{
    nome: string;
    nota: number;

    constructor(nome: string, nota:number){
        this.nome = nome;
        this.nota = nota;
    }
}

class Turma{
    nomeTurma: string;
    alunos: Aluno[];

    constructor(nomeTurma: string){
        this.nomeTurma = nomeTurma;
        this.alunos = [];
    }

    adicionarAluno(aluno: Aluno): void{
        this.alunos.push(aluno);
        console.log('Alunos adicionado na turma')
    }
}
let c2 = new Turma('Turma B');
let c1 = new Aluno('João Carlos', 8.5);
let c3 = new Aluno('Pedrinhp', 9.4);

c2.adicionarAluno(c1);
c2.adicionarAluno(c3);