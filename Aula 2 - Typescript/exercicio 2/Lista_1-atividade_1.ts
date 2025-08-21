// exercio 1 

class Aluno {
    _nome: string;
    _matricula: number;
    _notaMedia: number;
    _disciplinas: string;

    get nome(): string{
        return this._nome;
    }

    set nome(nome: string){
        this._nome = nome;
    }

    get matricula(): Number{
        return this._matricula;
    }

    set matricula(matricula: number){
        this._matricula = matricula;
    }

    get notaMedia(): number{
        return this._notaMedia;
    }

    set notaMedia(notaMedia: number){
        this._notaMedia = notaMedia;
    }

    get disciplinas(): string{
        return this._disciplinas ;
    }

    set disciplinas(disciplinas: string){
        this._disciplinas = disciplinas;
    }
}

let aluno_1 = new Aluno();
aluno_1._nome = "João Carlos Fagundez";
aluno_1._matricula = 12345;
aluno_1._notaMedia = 100;
aluno_1.disciplinas = "Orientaçao a objetos";

console.log('************************************')
console.log('Nome do aluno:', aluno_1._nome);
console.log('Numero da matricula: %d', aluno_1._matricula);
console.log('Nota Media: %d', aluno_1._notaMedia);
console.log('Disciplina:', aluno_1._disciplinas);
console.log('************************************')

console.log('**** Aluno alterado ****');
aluno_1._nome = "Pedro Roberto";
aluno_1._matricula = 4321;
aluno_1.notaMedia = 89;
aluno_1._disciplinas = "Banco de dados"

console.log('Nome do aluno:', aluno_1._nome);
console.log('Numero da matricula: %d', aluno_1._matricula);
console.log('Nota Media: %d', aluno_1._notaMedia);
console.log('Disciplina:', aluno_1._disciplinas);
console.log('************************************')

