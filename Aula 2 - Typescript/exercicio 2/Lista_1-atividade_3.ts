// atividade 3 

class Banco{
    _numeroDeConta: number;
    _saldo: number;
    _titular: string;

    get numeroDeConta(): number{
        return this._numeroDeConta;
    }
    set numeroDeConta(numeroDeConta: number){
        this._numeroDeConta = numeroDeConta;
    }

    get saldo(): number{
        return this._saldo;
    }
    set saldo(saldo: number){
        this._saldo = saldo;
    }

    get titular(): string{
        return this._titular;
    }
    set titular(titular: string){
        this._titular = titular;
    }

    deposito(): void{
        this._saldo += 100;
    }
}

let cliente = new Banco();
cliente._titular = "João Carlos Fagundez";
cliente._saldo = 250;
cliente._numeroDeConta = 5045  ;

console.log("**********************************");
console.log("*** Sistema do Banco ***");
console.log("Nome do cliente: ", cliente._titular);
console.log("Saldo Disponivel: %d", cliente._saldo);
console.log('Numero de conta: %d', cliente._numeroDeConta);
console.log("**********************************");

cliente.deposito();

console.log("*** Depositando... ***");

console.log("**********************************");
console.log("*** Sistema do Banco ***");
console.log("Nome do cliente: ", cliente._titular);
console.log("Saldo Disponivel: %d", cliente._saldo);
console.log('Numero de conta: %d', cliente._numeroDeConta);
console.log("**********************************");




