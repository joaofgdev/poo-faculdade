class Tarefa {
    private descricao: string;
    private concluida: boolean;

    constructor(descricao: string){
        this.descricao = descricao;
        this.concluida = false
    }

    getDescricao(): string{
        return this.descricao
    }

    getConcluida(): boolean{
        return this.concluida
    }

    MarcarConcluida(): void{
        if(this.concluida == false){
            this.concluida = true
            console.log('Tarefa concluida!')
        }else {
            console.log('Esta tarefa ja foi concluida')
        }
    }

    isConcluida(): void{
        if(this.concluida == true){
            console.log('Tarefa Concluida')
        }else {
            console.log('Esta tarefa não esta concluida')
        }
    }
}

class Projeto {
    private tarefas: Tarefa[];

    constructor(){
        this.tarefas = []
    }

    addTarefa(tarefa: Tarefa){
       return this.tarefas.push(tarefa)
    }

    contarTarefasConcluidas(): number{
        let contador: number = 0

        for (let i= 0; i < this.tarefas.length; i++) {
            if(this.tarefas[i].getConcluida()){
                contador ++;
            }
            return contador
            
        }
    }

}
let projeto = new Projeto();
let t1 = new Tarefa("Estudar TypeScript");
let t2 = new Tarefa("Ler artigo de programação");
let t3 = new Tarefa("Fazer exercícios");

projeto.addTarefa(t1);
projeto.addTarefa(t2);
projeto.addTarefa(t3);

t1.MarcarConcluida();
t3.MarcarConcluida();