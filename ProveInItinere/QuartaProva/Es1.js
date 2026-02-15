class MediaMobile {
    #k; // il numero di valori iniziali
    #values; // array che verra' inizializzato con i valori iniziali dati come parametro, pero' dato che non mi serve per fare altro
              // ogni volta che applico la formula, rimuovo il valore salvato "piu vecchio" e ci aggiungo quello appena calcolato 
    constructor(k, ...values){
        this.#k = k;
        this.#values = values.slice(); // prendo tutti i valori dati come parametro e li trasformo in un array usando il metodo slice
    }
    *succ(){
        let counter = 0; // banalmente lo uso per capire se devo utilizzare la formula o semplicemente restituire uno dei valori iniziali
        while (true){ // ciclo while perche' voglio che il metodo succ sia un generatore, poi ovviamente utilizzando gli yield 
                       // vado ad "interromperlo" momentaneamente
            counter ++;
            // Se il contatore e' maggiore della quantita dei valori inziiali allora uso la formula, senno'
            // restituisco semplicemente il valore contenuto nell'array values
            if (counter > this.#k) {
                let sum = 0;
                for (let i=0; i<this.#values.length; i++){
                    sum += this.#values[i] 
                }
                let newValue = Math.floor(sum/this.#k) // math.floor arrotonda per difetto come chiede l'esercizio
                this.#values.push(newValue); // aggiungo il nuovo valore calcolato in coda all'array
                this.#values.shift(); // Rimuovo l'elemento in testa
                yield newValue; 
            }else{
                yield this.#values[counter - 1]; // -1 perche negli array le posizioni iniziano da 0
            }
        }
    }
}

let myobj = new MediaMobile (3,2,3,6);
var x = myobj.succ()
x.next()
x.next()
x.next()
console.log(x.next().value)
console.log(x.next().value)
console.log(x.next().value)
