// exercicio 4 

class Funcinario{
    _nome: string;
    _cargo: string;
    _salario: number;

    get nome(): string{
        return this._nome;
    }
    set nome(nome: string){
        this._nome = nome;
    }

    get cargo(): string{
        return this._cargo;
    }
    set cargo(cargo: string){
        this._cargo = cargo;
    }

    get salario(): number{
        return this._salario;
    }
    set salario(salario: number){
        this._salario = salario
    }

    aumento(): void{
        this._salario *= 1.10;
    }
}

let mecanico = new Funcinario();
mecanico._nome = "Roberto";
mecanico._cargo = "Mecanico";
mecanico._salario = 1850;

let fulaninho = new Funcinario();
fulaninho._nome = "Marquinhos";
fulaninho._cargo = "Engenheiro";
fulaninho._salario = 3500;

console.log("**********************************");
console.log("*** Sistema de Funcionarios ***");
console.log('Nome: ', mecanico.nome);
console.log("Cargo do funcionario: ", mecanico.cargo);
console.log("Salario: %d", mecanico.salario);
console.log("**********************************");
console.log("**********************************");
console.log('Nome: ', fulaninho.nome);
console.log("Cargo do funcionario: ", fulaninho.cargo);
console.log("Salario: %d", fulaninho.salario);
console.log("**********************************");

console.log("** 5 dias depois .... ***");

mecanico.aumento();
fulaninho._cargo = 'Engenheiro - senior'

console.log("**********************************");
console.log("*** Sistema de Funcionarios ***");
console.log('Nome: ', mecanico.nome);
console.log("Cargo do funcionario: ", mecanico.cargo);
console.log("Salario: %d", mecanico.salario);
console.log("**********************************");
console.log("**********************************");
console.log('Nome: ', fulaninho.nome);
console.log("Cargo do funcionario: ", fulaninho.cargo);
console.log("Salario: %d", fulaninho.salario);
console.log("**********************************");





