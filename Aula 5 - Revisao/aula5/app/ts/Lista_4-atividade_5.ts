class ContaBancaria{
    private saldo: number;
    private titular: string;

    constructor(saldo: number, titular: string){
        this.saldo = saldo;
        this.titular = titular;
    }


    getTitular(): string{
        return this.titular
    }

    setSaldo(saldo: number){
        if( saldo <= 0){
            console.log('Saldo negativo ou inesistente....');
        }
        else{
            return saldo;
        }
    }
}

let b1 = new ContaBancaria(0, 'João Carlos');
console.log(b1.setSaldo(34));
console.log(b1.getTitular());