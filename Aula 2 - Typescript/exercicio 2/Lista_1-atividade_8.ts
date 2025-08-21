class Biblioteca{
    _titulo: string;
    _autor: string;
    _numeroDePaginas: number;
    // comportamentos
    _emprestimo: string;
    _lido: string
    _porcentagemDeLeitura: number;

    
    get titulo() : string {
        return this._titulo;
    }
    set titulo(titulo : string) {
        this._titulo = titulo;
    }

    get autor() : string {
        return this._autor;
    }
    set autor(autor : string) {
        this._autor = autor;
    }

    get emprestimo() : string {
        return this._emprestimo;
    }
    set emprestimo(emprestimo : string) {
        this._emprestimo = emprestimo;
    }
    
    get lido(): string{
        return this._lido;
    }
    set lido(lido : string){
        this._lido = lido;
    }

    get porcentagemDeLeitura(): number{
        return this._porcentagemDeLeitura;
    }
    set porcentagemDeLeitura( porcentagemDeLeitura : number){
        this._porcentagemDeLeitura = porcentagemDeLeitura;
    }

    get numeroDePaginas(): number{
        return this._numeroDePaginas;
    }
    set numeroDePaginas( numeroDePaginas : number){
        this._numeroDePaginas = numeroDePaginas
    }
    
    emprestado(): void{
        this._emprestimo = "Sim";
    }

    lendo(): void{
        this._lido = "Sim";
    }

    leitura(){
        this._porcentagemDeLeitura += 10;
    }
}

let livro = new Biblioteca();
livro.autor = "Stephen King";
livro.titulo = 'Mr. Mercedes';
livro.emprestimo = "Não";
livro.porcentagemDeLeitura = 0;
livro.numeroDePaginas = 350;
livro.lido = "Não";

console.log("=== Detalhes do Livro ===");
console.log("Título:", livro.titulo);
console.log("Autor:", livro.autor);
console.log("Número de Páginas:", livro.numeroDePaginas);
console.log("Está emprestado?", livro.emprestimo);
console.log("Porcentagem de Leitura:", livro.porcentagemDeLeitura + "%");
console.log("Esta Lendo?", livro.lido);

livro.emprestado();
livro.lendo();
livro.porcentagemDeLeitura = 20;

console.log("=== Detalhes do Livro ===");
console.log("Título:", livro.titulo);
console.log("Autor:", livro.autor);
console.log("Número de Páginas:", livro.numeroDePaginas);
console.log("Está emprestado?", livro.emprestimo);
console.log("Porcentagem de Leitura:", livro.porcentagemDeLeitura + "%");
console.log("Esta Lendo?", livro.lido);

livro.leitura();
livro.leitura();

console.log("=== Detalhes do Livro ===");
console.log("Título:", livro.titulo);
console.log("Autor:", livro.autor);
console.log("Número de Páginas:", livro.numeroDePaginas);
console.log("Está emprestado?", livro.emprestimo);
console.log("Porcentagem de Leitura:", livro.porcentagemDeLeitura + "%");
console.log("Esta Lendo?", livro.lido);