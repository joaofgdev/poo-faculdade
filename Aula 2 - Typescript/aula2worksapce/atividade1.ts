// Aula 2 - Programação orientada a objeto 
class Carro{
    modelo: string;
    _cor: string;
    placa: string;
    numPortas: string;

    get cor(): string{
        return this._cor;
    }

   set cor(cor: string){
    this._cor = cor;
   } 
}

// let c = new Carro();
// c.cor = 'Vermelho';
// console.log(c.cor);

// let outroCarro = new Carro();
// outroCarro._cor = "prata";
// console.log(outroCarro._cor);

class Moto {
    _modelo: string;
    _cor: string;
    placa: string;
    motor: string;

    get cor(): string{
        return this._cor;
    }

    set cor(cor: string){
        this._cor = cor;
    }

    get modelo(): string{
        return this._modelo;
    }

    set modelo(modelo: string){
        this._modelo = modelo
    }

    
}

let motinha = new Moto();
motinha._cor = "preta";
console.log(motinha._cor)
motinha._modelo = "moto do kramer";
console.log(motinha._modelo)



