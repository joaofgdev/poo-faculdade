// ---------- Classe Participante ----------
class Participante {
    public nome: string;
    private confirmado: boolean;

    constructor(nome: string) {
        this.nome = nome;
        this.confirmado = false;
    }

    confirmarPresenca(): void {
        if (this.confirmado == false) {
            this.confirmado = true;
            console.log(`${this.nome} confirmou presença!`);
        } else {
            console.log(`${this.nome} já tinha confirmado presença.`);
        }
    }

    isConfirmado(): boolean {
        return this.confirmado;
    }
}

// ---------- Classe Evento ----------
class Evento {
    public nome: string;
    public data: string;
    private participantes: Participante[];

    constructor(nome: string, data: string) {
        this.nome = nome;
        this.data = data;
        this.participantes = [];
    }

    public inscreverParticipante(participante: Participante): void {
        let jaInscrito = false;
        for (let i = 0; i < this.participantes.length; i++) {
            if (this.participantes[i].nome === participante.nome) {
                jaInscrito = true;
                break;
            }
        }

        if (jaInscrito) {
            console.log(`${participante.nome} já está inscrito no evento.`);
        } else {
            this.participantes.push(participante);
            console.log(`${participante.nome} foi inscrito no evento ${this.nome}.`);
        }
    }

    public gerarRelatorioConfirmados(): void {
        console.log(`Relatório de confirmados para o evento "${this.nome}":`);
        for (let i = 0; i < this.participantes.length; i++) {
            if (this.participantes[i].isConfirmado()) {
                console.log(`- ${this.participantes[i].nome}`);
            }
        }
    }

    public listarParticipantes(): void {
        console.log(`Todos os participantes do evento "${this.nome}":`);
        for (let i = 0; i < this.participantes.length; i++) {
            console.log(`- ${this.participantes[i].nome}`);
        }
    }
}

const joaoo = new Participante("João");
const mariaa = new Participante("Maria");
const pedroo = new Participante("Pedro");

const aniversario = new Evento("Festa de Aniversário", "30/08/2025");


aniversario.inscreverParticipante(joaoo);
aniversario.inscreverParticipante(mariaa);
aniversario.inscreverParticipante(pedroo);
aniversario.inscreverParticipante(joaoo); 

joaoo.confirmarPresenca();
mariaa.confirmarPresenca();

aniversario.listarParticipantes();

aniversario.gerarRelatorioConfirmados();
