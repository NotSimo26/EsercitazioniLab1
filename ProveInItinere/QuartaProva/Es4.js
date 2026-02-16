// Voglio scrivermi un ulteriore classe che rappresenta un grafo non orientato
// cosi viene tutto piu ordinato
class Graph {
    #gl; // voglio utilizzare una lista di adiacenza per rappresentarlo (come visto nella lezione 18)
    constructor(){
        this.#gl = {}; // inizializzo a lista vuota
    }
    // metodo privato per ricercarmi un elemento value in un array arr, restituisce true se lo trova, false altrimenti
    #arrayFind(arr, value){ 
        for (let i = 0; i< arr.length; i++){
            if (arr[i] === value) return true
        }
        return false
    }
    addArc(a, b){ // Metodo per aggiungere un arco nel grafo, se non 
        // se i nodi non sono presenti nel grafo li inserisco
        let newNodes = 0;
        if (!(a in this.#gl)) {
            this.#gl[a] = []
            newNodes+=1;
        }
        if (!(b in this.#gl)) {
            this.#gl[b] = []
            newNodes+=1;
        }
        // ovviamente il collegamento va in tutti e due dato che non e' orientato
        this.#gl[a].push(b);
        this.#gl[b].push(a); 
        return newNodes;
    }
    // restituisce true se trova un arco tra i due nodi a e b, altrimenti false
    isArc(a,b){
        if (!(a in this.#gl) || !(b in this.#gl)) return false;
        return (this.#arrayFind(this.#gl[a],b) || this.#arrayFind(this.#gl[b],a));
    }
    // ho creato questo metodo utilizzando un famoso algoritmo di pathfind per i grafi chiamato BFS
    // mi serve per ottenere il path piu corto possibile da un nodo ad un altro (null se non esiste)
    pathfindBFS(start, end){
        // immagino che devo "appiccare un fuoco" nel nodo start presente nel grafo
        // con questo algoritmo aspetto che il fuoco si disparga fino ad arrivare al nodo end
        // il fuoco si disparge solo tra i vicini di un nodo quindi mi salvo un oggetto
        // contenente tutti i nodi "bruciati", ovvero che ho gia visitato
        // ed un array per capire quali tra i nodi visitati devo visitarne i figli.
        if (start === end) return [start]; // ovviamente se il nodo di partenza e' quello che cerco restituisco un array contenente solo quel nodo
        let burnt = {};
        burnt[start] = true; // visito il nodo di partenza
        // questo e' un array dove sostanzialmente salvo tutti i nodi che ho gia bruciato (visitato)
        // che pero' devo ancora visitare i suoi vicini.
        // ovviamente lo inizializzo con il punto di partenza dentro, quando questo array sara' vuoto
        // vorra' dire che ho visitato tutto il grafo.
        let queue = [];
        queue.unshift(start); 
        let parent = {}; // qui mi salvo il padre dei nodi che visito, in modo da ricostruire il percorso alla fine

        while(queue.length >0){
            let currentNode = queue.shift(); // il metodo shift rimuove il primo elemento dall'array e lo restituisce
            // Scorro su tutti i vicini del nodo currentNode
            for(let i=0; i< this.#gl[currentNode].length; i++){
                let neighbor = this.#gl[currentNode][i];
                if (burnt[neighbor]) continue; // se l'ho gia visitato non faccio nulla
                parent[neighbor] = currentNode;
                if (neighbor === end){
                    // se questo nodo e' la fine del mio cammino
                    // allora ricostruisco il percorso e lo restituisco
                    let path = [];
                    let node = neighbor;
                    // finche il nodo ha un padre lo inserisco nel mio array e nodo diventa il padre
                    while(node !== undefined){
                        path.unshift(node);
                        node = parent[node];
                    }
                    return path;
                }
                // lo segno come gia visitato e lo inserisco nella coda
                // dei nodi di cui visitarne i vicini
                burnt[neighbor] = true;
                queue.push(neighbor);
            }
        }

        return null;
    }
}

class MapStation{
    size;
    #graph;
    constructor(){
        this.size = 0;
        this.#graph = new Graph();
    }
    binario(u,v){
        this.size+=this.#graph.addArc(u,v);
    }
    diretto(u,v){
        return this.#graph.isArc(u,v);
    }
    raggiungibile(u,v){
        if (this.#graph.pathfindBFS(u,v)){
            return true;
        }else{
            return false;
        }
    }
    percorso(u,v){
        return this.#graph.pathfindBFS(u,v)
    }
}

let myMap = new MapStation();


myMap.binario("Oristano", "Cagliari")
myMap.binario("Fiumicino Aeroporto", "Roma Termini");
myMap.binario("Roma Termini", "Pisa C.le");
myMap.binario("Roma Termini", "Firenze SMN");
myMap.binario("Pisa C.le", "Firenze SMN");

console.log(myMap.size)
console.log(myMap.diretto("Pisa C.le", "Roma Termini"))
console.log(myMap.diretto("Pisa C.le", "Fiumicino Aeroporto"))
console.log(myMap.raggiungibile("Pisa C.le", "Fiumicino Aeroporto"))
console.log(myMap.raggiungibile("Roma Termini", "Cagliari"))
console.log(myMap.percorso("Pisa C.le", "Fiumicino Aeroporto"))
console.log(myMap.percorso("Firenze SMN", "Oristano"))
myMap.binario("Pisa S.Rossore", "Pisa C.le")
console.log(myMap.size)
