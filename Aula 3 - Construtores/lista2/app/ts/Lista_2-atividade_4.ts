class Circulo{
    raio: number
    _cor: string

    constructor(raio: number, cor?: string){
        this.raio = raio;

        if(this._cor != undefined){
            this._cor = cor;
        }
        else{
            this._cor = 'Preto';
        }
    }

    calcularCircunferencia(): void{
        let valor = 2 * Math.PI * this.raio;
        console.log('Pi do circulo: ',valor);
    }
}

let circulos = new Circulo(5);
circulos.calcularCircunferencia();

let circulo2 = new Circulo(10, 'Vermelho');
circulo2.calcularCircunferencia();
console.log('Cor do circulo: %s', circulo2._cor);
