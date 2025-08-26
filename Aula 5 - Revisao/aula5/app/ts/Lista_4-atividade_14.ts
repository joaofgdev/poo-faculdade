class Carteira {
    private saldo: number;
    private investimentos: [string, number][];

    constructor() {
        this.saldo = 0;
        this.investimentos = [];
    }

    public getSaldo(): number {
        return this.saldo;
    }

    public getInvestimentos(): [string, number][] {
        return this.investimentos;
    }

    public adicionarSaldo(valor: number): void {
        if (valor > 0) {
            this.saldo += valor;
            console.log(`Saldo adicionado: R$ ${valor}. Saldo atual: R$ ${this.saldo}`);
        } else {
            console.log("Valor inválido. O valor deve ser maior que zero.");
        }
    }

    public removerSaldo(valor: number): void {
        if (valor > 0 && valor <= this.saldo) {
            this.saldo -= valor;
            console.log(`Saldo removido: R$ ${valor}. Saldo atual: R$ ${this.saldo}`);
        } else {
            console.log("Valor inválido ou saldo insuficiente.");
        }
    }
}

class Transacao {
    public comprar(ativo: string, valor: number, carteira: Carteira): void {
        if (valor > 0 && valor <= carteira.getSaldo()) {
            carteira.removerSaldo(valor);
            const investimentos = carteira.getInvestimentos();

            let encontrou = false;
            for (let i = 0; i < investimentos.length; i++) {
                if (investimentos[i][0] === ativo) {
                    investimentos[i][1] += valor;
                    encontrou = true;
                    break;
                }
            }

            if (!encontrou) {
                investimentos.push([ativo, valor]);
            }

            console.log(`Compra realizada com sucesso`);
        } else {
            console.log("Saldo insuficiente");
        }
    }

    public vender(ativo: string, valor: number, carteira: Carteira): void {
        const investimentos = carteira.getInvestimentos();
        let investimentoExistente: [string, number] | null = null;

        for (let i = 0; i < investimentos.length; i++) {
            if (investimentos[i][0] === ativo) {
                investimentoExistente = investimentos[i];
                break;
            }
        }

        if (investimentoExistente && valor > 0 && valor <= investimentoExistente[1]) {
            investimentoExistente[1] -= valor;
            carteira.adicionarSaldo(valor);
            console.log(`Venda realizada com sucesso`);
        } else {
            console.log("Investimento insuficiente para venda");
        }
    }
}

const minhaCarteira = new Carteira();
minhaCarteira.adicionarSaldo(10000); 

const transacao = new Transacao();

transacao.comprar("Ação XYZ", 2000, minhaCarteira); 
transacao.comprar("Ação ABC", 3000, minhaCarteira); 
transacao.comprar("Ação DEF", 6000, minhaCarteira); 

transacao.vender("Ação XYZ", 500, minhaCarteira); 
transacao.vender("Ação ABC", 4000, minhaCarteira); 

console.log("Saldo final:", minhaCarteira.getSaldo());
console.log("Investimentos finais:", minhaCarteira.getInvestimentos());
