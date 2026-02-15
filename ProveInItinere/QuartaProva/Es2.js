class INode {
    a;
    b;
    left;
    right;
    constructor(interval){
        this.a = interval[0];
        this.b = interval[1];
        this.left = null;  // inizializzo i  figli a null
        this.right = null;
    }
    // Metodo privato per paragonare i 2 intervalli, restituisce true se il primo e' maggiore
    // del secondo, false altrimenti
    #isGreater(intervalA, intervalB){ 
        if (intervalA[0]>intervalB[0]){
            return true;
        }else if (intervalA[0] == intervalB[0]){
            if (intervalA[1] > intervalB[1]){
                return true;
            }
            return false;
        }
        return false;
    }
    add(n){
        // se il nodo corrente e' maggiore del nodo da inserire allora inserisco il nodo a sinistra
        // senno lo inserisco a destra
        if (this.#isGreater([this.a, this.b], [n.a, n.b])){
            if (this.left) {
                this.left.add(n)
            }else{
                this.left = n
            }
        }else{
            if (this.right) {
                this.right.add(n)
            }else{
                this.right = n
            }
        }
    }
    findValue(x){
        if (this.a<=x && this.b>=x){
            return this; // restituisco il riferimento a questo nodo
        }
        let foundOnLeft = this.left ? this.left.findValue(x):null; // se c'e un sottalbero sinistro lo cerco li, senno e' null
        let foundOnRight = this.right ? this.right.findValue(x):null;
        // se l'ho trovato a sinistra restituisco quello, senno' resituisco quello che ho trovato a destra (che potrebbe essere null)
        let found = foundOnLeft ? foundOnLeft:foundOnRight;
        return found;
    }
    get maxd(){
        // uso questa sintassi per evitarmi un if in modo da controllare se effettivamente
        // il sottoalbero sinistro e' presento o meno, se no allora leftMaxD e' 0
        let leftMaxD = this.left ? this.left.maxd:0;
        let rightMaxD = this.right ? this.right.maxd:0;

        // sostanzialmente considero come 1 la profondita' massima iniziale del nodo radice dove e' stato richiamato il metodo
        // poi utilizzando la ricorsione (fatto sopra) mi addiziono il valore del sottoalbero con la profondita' maggiore 
        // (utilizzando math.max che mi restituisce il numero massimo dei valori dati come parametro)
        return 1 + Math.max(leftMaxD, rightMaxD);
    }
    get mind(){
        // stessa logica di getMaxd pero utilizzando il valore minimo tra la minima profondita' del sott'albero
        // sinistro e quello destro
        let leftMinD = this.left ? this.left.mind:0;
        let rightMinD = this.right ? this.right.mind:0;
        // probabilmente ci sono modi migliori per farlo pero' ho dovuto verificare che se
        // il mind del sott'albero sinistro o quello destro e' = 0 allora basta sommarli, senno' ottengo
        // il valore minimo tra i 2, se non mettessi questa verifica il minimo di qualsiasi n e uno 0 e' sempre 0
        let min = leftMinD==0||rightMinD==0 ? leftMinD+rightMinD:Math.min(leftMinD, rightMinD); 
        return 1 + min;
    }
}

class YetAnotherAlbero {
    root;
    size;
    constructor(){
        this.root = null;
        this.size = 0;
    }
    addInterval(interval){
        if (!this.root){
            this.root = new INode(interval);
        }else{
            this.root.add(new INode(interval));
        }
        this.size ++;
    }
}