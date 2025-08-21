//ATIVIDADE 2: CRIAR CLASSE ESTUDANTE
class Estudante {
    // declaração dos atributos
    readonly Id: number;
    public nome: string;
    private _creditos: number;

    constructor(Id: number, nome: string, creditos: number) {
        this.Id = Id;
        this.nome = nome;
        this.creditos = creditos;
    }

    //usei get e set para validar creditos
    public get creditos(): number {
        return this._creditos;
    }

    public set creditos(creditos: number) {
        if (creditos > 0) {
            this._creditos = creditos;
        } else {
            console.log("Créditos inválidos. O valor padrão 1 será usado.");
            this._creditos = 1;
        }
    }

    //metodo acesso
    acesso(): void {
        if (this.creditos > 0) {
            console.log("Acesso permitido.");
        } else {
            console.log("Foi lhe acrescentado um crédito.");
        }
    }
}

let alunoFabio = new Estudante(1, "Fábio", 0);
alunoFabio.acesso();
console.log(
    "ID: " + alunoFabio.Id,
    "\nNome: " + alunoFabio.nome,
    "\nCreditos: " + alunoFabio.creditos
);