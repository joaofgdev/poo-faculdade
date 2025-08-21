class Produtos{
    _nome: string;
    _quantidade: number;
    _preco: number;

    get nome(): string{
        return this._nome
    }
    set nome( nome: string){
        this._nome = nome;
    }

    get quantidade(): number{
        return this._quantidade;
    }
    set quantidade( quantidade : number){
        this._quantidade = quantidade;
    }

    get preco(): number{
        return this._preco;
    }
    set preco( preco : number){
        this._preco = preco;
    }

    vender(): void{
        this.quantidade -= 1;
    }
}

let notebook = new Produtos();
notebook.nome = "Samsung Book - 4";
notebook.preco = 200;
notebook._quantidade = 45

let celular = new Produtos();
celular.nome = "Samsung S25";
celular.preco = 1560;
celular._quantidade = 200

console.log('=== Produtos ===');
console.log('Nome: ', notebook.nome);
console.log("Preço: ", notebook.preco);
console.log("Quantidade disponivel: ", notebook.quantidade);
console.log("================");
console.log("================");
console.log('Nome: ', celular.nome);
console.log("Preço: ", celular.preco);
console.log("Quantidade disponivel: ", celular.quantidade);
console.log("================");

notebook.vender();
notebook.vender();
notebook.vender();
notebook.vender();
notebook.vender();

celular.preco = 1400;

console.log('=== Produtos ===');
console.log('Nome: ', notebook.nome);
console.log("Preço: ", notebook.preco);
console.log("Quantidade disponivel: ", notebook.quantidade);
console.log("================");
console.log("================");
console.log('Nome: ', celular.nome);
console.log("Preço: ", celular.preco);
console.log("Quantidade disponivel: ", celular.quantidade);
console.log("================");
