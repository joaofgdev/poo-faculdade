class Usuario {
    public userName: string;
    private seguidores: Usuario[];
    private seguindo: Usuario[];

    constructor(userName: string) {
        this.userName = userName;
        this.seguidores = [];
        this.seguindo = [];
    }

    seguir(usuario: Usuario): void {

        let jaSegue = false;
        for (let i = 0; i < this.seguindo.length; i++) {
            if (this.seguindo[i].userName === usuario.userName) {
                jaSegue = true;
                break;
            }
        }

        if (jaSegue) {
            console.log(`${this.userName}, você já segue ${usuario.userName}`);
        } else {
            this.seguindo.push(usuario);
            usuario.seguidores.push(this);
            console.log(`${this.userName} agora segue ${usuario.userName}`);
        }
    }

    exibirSeguidores(): void {
        console.log(`Seguidores de ${this.userName}:`);
        this.seguidores.forEach((seguidor: Usuario) => {
            console.log(`- ${seguidor.userName}`);
        });
    }

    exibirSeguindo(): void {
        console.log(`${this.userName} está seguindo:`);
        this.seguindo.forEach((usuario: Usuario) => {
            console.log(`- ${usuario.userName}`);
        });
    }
}

class Post {
    public conteudo: string;
    public autor: Usuario;

    constructor(conteudo: string, autor: Usuario){
        this.conteudo = conteudo;
        this.autor = autor;
    }

    postar(): void {
        console.log(`${this.autor.userName} postou: ${this.conteudo}`);
    }
}


const joao = new Usuario("João");
const maria = new Usuario("Maria");
const pedro = new Usuario("Pedro");

joao.seguir(maria); 
maria.seguir(pedro); 
pedro.seguir(joao); 
joao.seguir(maria); 

joao.exibirSeguidores(); 
maria.exibirSeguidores(); 
pedro.exibirSeguidores(); 

const post1 = new Post("Olá, mundo!", joao);
const post2 = new Post("Bom dia a todos!", maria);
const post3 = new Post("Aprendendo TypeScript.", pedro);

post1.postar();
post2.postar();
post3.postar();
