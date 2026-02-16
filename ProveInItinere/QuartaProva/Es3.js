class FinestraLab extends Array {
    #pmaxc = 10;
    // dato che non posso usare il metodo splice ereditato dalla classe array
    // mi creo un metodo privato, che semplicemente prende 2 parametri
    // l'indice di inizio e n elementi da rimuovere
    #splice(start, nElements){
        for (let i = start; i<nElements; i++){
            this.shift();
        }
    }
    get maxc (){
        return this.#pmaxc;
    }
    set maxc (m){
        this.#pmaxc = m;
        let diff = this.length - m;
        if (diff > 0) {
            this.#splice(0, diff); // rimuove diff elementi partendo dalla testa
        }
    }
    push(...values){
        for (let i = 0; i<values.length; i++){
            if (this.length <= this.#pmaxc){
                this.#splice(0, this.length-this.#pmaxc+1);
            }
            this[this.length] = values[i];
        }
    }
    // sovrascrivo i metodi pop e splice ereditati dalla classe Array
    // in questo modo se li richiamo in un oggetto di classe FinestraLab non fa nulla
    pop(){
    }
    splice(){
    }

}

var w = new FinestraLab();
for (var i = 0; i < 10; i++) w.push(i);
w.maxc = 4;

console.log(w)