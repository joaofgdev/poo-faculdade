class ContaBancaria{
    private numeroConta: string;
    private saldo: number;

    public constructor(numeroConta: string, saldo: number){
        this.numeroConta = numeroConta;
        this.saldo = 0;
    }

    getSaldo(): number{
        return this.saldo
    }

    depositar(valor: number){
        if( valor > 0 ){
            this.saldo += valor;
        }
        else {
            console.log('Valor invalido tente novamente...');
        }
    }

    sacar(valor: number){
        if (valor <= this.saldo && valor > 0){
            return valor - this.saldo;
        }
        else{
            console.log('Valor invalido tente novamente...');
        }
    }
}

let b1 = new ContaBancaria("13553378669554", 20);
console.log(b1.depositar(25));
console.log(b1.getSaldo);
console.log(b1.sacar(15));
console.log(b1.getSaldo);