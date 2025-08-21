class Funcionario {
    private nome: string;
    private cargo: string;
    private salario: number;
    
    constructor(nome: string, cargo: string) {
        this.nome = nome;
        this.cargo = cargo;
        this.salario = 0;
    }
    
    public definirSalario(valor: number): void {
        if (valor > 1000) {
            this.salario = valor;
        } else {
            console.log("Salário deve ser maior que 1000");
        }
    }
    
    public getSalario(): number {
        return this.salario;
    }
    
    public aumentarSalario(percentual: number): void {
        this.salario = this.salario + (this.salario * percentual / 100);
    }
    
    public exibirInfo(): void {
        console.log(`Nome: ${this.nome}, Cargo: ${this.cargo}, Salário: R$ ${this.salario}`);
    }
}

// Teste 1: Funcionario com salário válido
let func1 = new Funcionario("João", "Desenvolvedor");
func1.definirSalario(3000);
func1.exibirInfo();

func1.aumentarSalario(10);
console.log(`Após aumento de 10%: R$ ${func1.getSalario()}`);

// Teste 2: Funcionario com salário inválido
let func2 = new Funcionario("Maria", "Analista");
func2.definirSalario(800);
func2.exibirInfo();

func2.definirSalario(2500);
func2.aumentarSalario(15);
console.log(`Maria após salário válido e aumento: R$ ${func2.getSalario()}`);