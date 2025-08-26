class Livro{
    titulo: string;
    autor: string;
    disponivel: boolean;

    constructor(titulo: string, autor: string, disponivel: boolean){
        this.autor = autor;
        this.disponivel = disponivel;
        this.titulo = titulo;
    }

    emprestar(disponivel: boolean,): void{
        if( disponivel != true){
            console.log('Este livro não está disponivel no momento.');
        } else{
            disponivel = false
            console.log('Livro emprestado com suscesso!');
        }
    }

    devolver(disponivel: boolean): void{
        if( disponivel == false){
            disponivel = true;
            console.log('Livro devolvido com sucesso!')
        }else{
            console.log('Este livro ainda esta na loja.')
        }
    }
}

let b2 = new Livro('Relatos de um gato viajante', 'Um ai', false);
b2.devolver(false);

