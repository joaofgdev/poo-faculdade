class Paciente {
    public nome: string;
    public idade: number;
    private sintomas: string[];

    constructor(nome: string, idade: number) {
        this.nome = nome;
        this.idade = idade;
        this.sintomas = [];
    }

    getSintomas(): string[] {
        return this.sintomas;
    }


    adicionarSintomas(novosSintomas: string[]): void {
        for (let i = 0; i < novosSintomas.length; i++) {
            const sintoma = novosSintomas[i];
            if (typeof sintoma === "string") {
                this.sintomas.push(sintoma);
                console.log(`Sintoma adicionado: "${sintoma}"`);
            } else {
                console.log(`Valor inválido ignorado: "${sintoma}" não é uma string válida.`);
            }
        }
    }
}

let paciente01 = new Paciente('João Carlos', 18);

paciente01.adicionarSintomas(['dor de cabeça', 'febre', 'vomito']);

console.log(`Sintomas finais do paciente ${paciente01.nome}:`);
console.log(paciente01.getSintomas());