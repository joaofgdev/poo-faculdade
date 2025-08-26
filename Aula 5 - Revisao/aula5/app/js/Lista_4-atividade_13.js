var Usuario = /** @class */ (function () {
    function Usuario(userName) {
        this.userName = userName;
        this.seguidores = [];
        this.seguindo = [];
    }
    Usuario.prototype.seguir = function (usuario) {
        var jaSegue = false;
        for (var i = 0; i < this.seguindo.length; i++) {
            if (this.seguindo[i].userName === usuario.userName) {
                jaSegue = true;
                break;
            }
        }
        if (jaSegue) {
            console.log("".concat(this.userName, ", voc\u00EA j\u00E1 segue ").concat(usuario.userName));
        }
        else {
            this.seguindo.push(usuario);
            usuario.seguidores.push(this);
            console.log("".concat(this.userName, " agora segue ").concat(usuario.userName));
        }
    };
    Usuario.prototype.exibirSeguidores = function () {
        console.log("Seguidores de ".concat(this.userName, ":"));
        this.seguidores.forEach(function (seguidor) {
            console.log("- ".concat(seguidor.userName));
        });
    };
    Usuario.prototype.exibirSeguindo = function () {
        console.log("".concat(this.userName, " est\u00E1 seguindo:"));
        this.seguindo.forEach(function (usuario) {
            console.log("- ".concat(usuario.userName));
        });
    };
    return Usuario;
}());
var Post = /** @class */ (function () {
    function Post(conteudo, autor) {
        this.conteudo = conteudo;
        this.autor = autor;
    }
    Post.prototype.postar = function () {
        console.log("".concat(this.autor.userName, " postou: ").concat(this.conteudo));
    };
    return Post;
}());
var joao = new Usuario("João");
var maria = new Usuario("Maria");
var pedro = new Usuario("Pedro");
joao.seguir(maria);
maria.seguir(pedro);
pedro.seguir(joao);
joao.seguir(maria);
joao.exibirSeguidores();
maria.exibirSeguidores();
pedro.exibirSeguidores();
var post1 = new Post("Olá, mundo!", joao);
var post2 = new Post("Bom dia a todos!", maria);
var post3 = new Post("Aprendendo TypeScript.", pedro);
post1.postar();
post2.postar();
post3.postar();
