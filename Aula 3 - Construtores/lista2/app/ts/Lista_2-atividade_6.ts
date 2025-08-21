class Veiculo{
    public marca: string;
    public modelo: string;

    constructor(marca: string, modelo:string){
        this.marca = marca;
        this.modelo = modelo;
    }

    public descrever(): string;
    public descrever(detalhado: boolean): string;

    public descrever(detalhado?: boolean): string{
        if(detalhado === true){
            return 'Veiculo: ' + this.marca + ' ' + this.modelo + ' (descrição detalhada) ';
        }
        else {
            return 'Veiculo: ' + this.marca + ' ' + this.modelo ;
        }
    }
}

let carro = new Veiculo("Toyota", "Corolla");
console.log(carro.descrever());
console.log(carro.descrever(true))