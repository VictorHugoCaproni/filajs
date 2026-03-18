class Fila{
    #inicio;
    #fim;
    #qtd;
    #elementos;

    constructor(tamanho=10){
        this.#fim = -1;
        this.#inicio = 0;
        this.#qtd = 0;
        this.#elementos = new Array(tamanho);
    }

    // Verifica se a fila está cheia
    isFull() {
        // A fila está cheia quando a quantidade de elementos for igual ao tamanho do array de elementos
        return this.#qtd === this.#elementos.length;
    }

    // Verifica se a fila está vazia
    isEmpty() {
        // A fila está vazia quando não tem ninguém nela
        return this.#qtd === 0;
    }

    //adiciona alguém no final da fila
    enqueue(valor) {
        //antes de entrar, verifica se ainda tem lugar
        if (this.isFull()) {
            console.log("Fila cheia");
            return;
        }

        //Move o marcador de fim para o próximo lugar a % faz a fila ser "circular" quando chega no fim do array,
        //volta para o começo (se houver espaço)
        this.#fim = (this.#fim + 1) % this.#elementos.length;

        //Coloca o novo elemento nesse lugar
        this.#elementos[this.#fim] = valor;

        //Avisa que tem mais um na fila
        this.#qtd++;
    }

    //remove quem está no comeco da fila
    dequeue() {
     
        if (this.isEmpty()) {
            console.log("Fila vazia");
            return null;
        }

        //Pega o elemento que está na frente
        const elemento = this.#elementos[this.#inicio];
        this.#inicio = (this.#inicio + 1) % this.#elementos.length;
        this.#qtd--;

        return elemento;
    }
}

        const fila = new Fila(3);

        fila.enqueue("victor");
        fila.enqueue("mateus");
        fila.enqueue("fabio");
        fila.enqueue("daniela"); //eve mostrar "fila cheia"

        console.log(fila.dequeue()); //mostra "victor"
        console.log(fila.dequeue()); //mostra "mateus"
        console.log(fila.dequeue()); 