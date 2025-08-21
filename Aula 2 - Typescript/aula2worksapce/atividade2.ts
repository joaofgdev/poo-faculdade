class GuardaRoupa {
    _tamanho : string;
    _portas : number;
    _cor: string;
    _espelho: boolean;

    
    get tamanho() : string {
        return this._tamanho
    }

    
    set tamanho(tamanho : string) {
        this._tamanho = tamanho;
    }

}

let guardaRoupa = new GuardaRoupa();
guardaRoupa._cor = "Preto";
guardaRoupa._tamanho = "Grande";
guardaRoupa._portas = 3;
guardaRoupa._espelho = true;
console.log("O meu guarda roupa tem %d portas", guardaRoupa._portas);
console.log("O meu guarda roupa é %d", guardaRoupa._tamanho);
console.log("O meu guarda roupa e %d", guardaRoupa._cor);


