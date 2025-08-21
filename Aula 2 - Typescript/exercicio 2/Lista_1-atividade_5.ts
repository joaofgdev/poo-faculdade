// exercicio 5
class Telefone {
    _marca: string;
    _modelo: string;
    _bateria: number;

    get marca(): string{
        return this._marca
    }
    set marca(marca : string){
        this._marca = marca
    }

    get modelo(): string{
        return this._modelo
    }
    set modelo(modelo: string){
        this._modelo = modelo
    }

    get bateria(): number{
        return this._bateria
    }
    set bateria(bateria: number){
        this._bateria = bateria
    }
    carregar(): void{
        this._bateria = 100
    }
    usarOTelefone(): void{
        this._bateria -= 10
    }
}

let celular = new Telefone();
celular._marca = "samsung";
celular._modelo = 'A54';
celular._bateria = 60;

console.log('*****************************');
console.log('Modelo do celular: ', celular._modelo);
console.log('Marca do celular: ', celular._marca);
console.log('Status da bateria: %d %', celular._bateria);
console.log('*****************************');

celular._modelo = "S25";
celular.carregar();

console.log('*****************************');
console.log('Modelo do celular: ', celular._modelo);
console.log('Marca do celular: ', celular._marca);
console.log('Status da bateria: %d %', celular._bateria);
console.log('*****************************');