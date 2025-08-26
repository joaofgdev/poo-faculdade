var Aluno = /** @class */ (function () {
    function Aluno(nome, nota) {
        this.nome = nome;
        this.nota = nota;
    }
    return Aluno;
}());
var Turma = /** @class */ (function () {
    function Turma(nomeTurma) {
        this.nomeTurma = nomeTurma;
        this.alunos = [];
    }
    Turma.prototype.adicionarAluno = function (aluno) {
        this.alunos.push(aluno);
        console.log('Alunos adicionado na turma');
    };
    return Turma;
}());
var c2 = new Turma('Turma B');
var c1 = new Aluno('João Carlos', 8.5);
var c3 = new Aluno('Pedrinhp', 9.4);
c2.adicionarAluno(c1);
c2.adicionarAluno(c3);
