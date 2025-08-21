class Livro {
    private titulo: string;
    private autor: string;
    private anoPublicacao: number;
    
    constructor(titulo: string, autor: string, anoPublicacao: number) {
        this.titulo = titulo;
        this.autor = autor;
        
        const anoAtual = new Date().getFullYear();
        this.anoPublicacao = anoPublicacao <= anoAtual ? anoPublicacao : anoAtual;
    }
    
    public getTitulo(): string {
        return this.titulo;
    }
    
    public getAutor(): string {
        return this.autor;
    }
    
    public getAnoPublicacao(): number {
        return this.anoPublicacao;
    }
    
    public exibirDetalhes(): void {
        console.log(`Título: ${this.titulo}`);
        console.log(`Autor: ${this.autor}`);
        console.log(`Ano: ${this.anoPublicacao}\n`);
    }
}

// Teste 1: Livro válido
let livro1 = new Livro("1984", "George Orwell", 1949);
livro1.exibirDetalhes();

// Teste 2: Livro com ano futuro (inválido)
let livro2 = new Livro("Livro do Futuro", "Autor X", 2030);
livro2.exibirDetalhes();