// Esempio di funzioni base  per la gestione delle liste
// utilizzando la ricorsione

// Stampa tutti i valori della lista in ordine
function listPrint(head){
    if (!head) return; // se non ho la lista non posso fare nulla

    console.log(head.value)
    // se c'e' head.next, esiste quindi un nodo successivo, richiamo la funzione
    // con quel nodo come parametro
    if (head.next){
        listPrint(head.next);
    }
}

// Restituisce il primo nodo che contiene value, oppure null se non trovato
function listFind(head, value){
    if(!head || value === undefined) return null; // se non ho la lista o il valore non posso fare niente

    // se il valore nel nodo head e' quello cercato allora semplicemente
    // restituisco questo
    if (head.value === value){
        return head;
    }
    // se invece non e' il valore cercato, verifico che ci sta un nodo successivo (next)
    // e richiamo la stessa funzione col nodo successivo (ricorsione)
    // ovviamente se non c'e' alcun nodo successivo, restituisco null
    if (head.next){
        return listFind(head.next, value);
    }else{
        return null;
    }
}

// Inserisce un nuovo nodo con valore value dopo il nodo x
function listInsert(x, value){
    // mi salvo il nodo successivo a x (che potrebbe anche essere null),
    // e lo reimposto con un nuovo nodo con valore quello passato come parametro
    // che come next ha quello che aveva x 
    // quindi il nuovo nodo si aggiunge tra il nodo x e i suoi vecchi successivi
    if (!x) return; // se x non esiste (o e' null) non posso fare nulla
    let next = x.next;
    x.next = {value: value, next : next};
}


// gli inserimenti e rimozioni nelle liste (push, pop, shift unshift) li
// ho scritti in modo che modifichino il riferimento della lista dato come parametro
// pero' in alternativa si potrebbe fare in modo che creino una nuova lista e restituisca 
// quella, pero' credo abbia piu senso la prima versione, perche' cosi per fare un inserimento
// ad una lista ti basta richiamare la funzione mettendo quella come parametro
// Es: listShift(myList)


// Rimuove il nodo in testa e restituisce una coppia 
// [testa aggiornata, valore rimosso]
function listShift(head){
    if (!head) return; // se non ho la lista non posso fare nulla
    // modifico la value con quella del nodo successivo e il next col next del nodo successivo
    // cosi elimino il nodo in testa, ovviamente se un next non esiste modifico la lista con null (lista vuota) dato
    // che non rimane nessun nodo
    let oldHeadValue = head.value;
    if (!head.next){
        head = null;
    }else{
        head.value = head.next.value;
        head.next = head.next.next;
    }
    return [head, oldHeadValue];
}

// Inserisce un nuovo nodo in testa e restituisce la testa aggiornata
function listUnshift(head, value){
    if(!head || value === undefined) return null; // se non ho la lista o il valore non posso fare niente
    // mi salvo la lista in una variabile e modifico la lista (visto che ho il riferimento)
    // mettendo come value la nuova value e come next la lista vecchia (salvata prima)
    let oldNode = { value: head.value, next: head.next };
    head.value = value;
    head.next = oldNode;
    return head;
}


//Aggiunge un nodo in coda e restituisce la testa aggiornata
function listPush(head,value){
    if(!head || value === undefined) return null; // se non ho la lista o il valore non posso fare niente
    if (head.next){
        listPush(head.next, value); //uso la ricorsione per scorrere la lista e arrivare in fondo (in coda)
    }else{
        listInsert(head, value);
    }
    return head;
}

//Rimuove il nodo in coda e restituisce una coppia
//[testa aggiornata, valore rimosso]
function listPop(head){
    if (!head) return; // se non ho la lista non posso fare nulla
    let oldHeadValue = head.value;
    if (!head.next){ // se non c'e' un nodo successivo (quindi un singolo elemento) la lista diventa vuota (null)
        head = null;
    }else if(!head.next.next){ // se il nodo successivo non ha un next (quindi e' l'ultimo) lo rimuovo
        head.next = null;
    }else{
        listPop(head.next)  // se invece se un successivo del successivo allora faccio ricorsione
    }
    return [head, oldHeadValue];
}

// Restituisce il numero di nodi nella lista
function listLenght(head){
    let n = 0;
    if (head){
        n = 1 + listLenght(head.next); // aggiungo 1 per ogni chiamata ricorsiva
    }
    return n;
}

// Crea e restituisce una nuova lista identica a head
function listCopy(head){
    if (!head) return null; // se ho una lista vuota ritorno null
    // inizializzo la newList con valore quello del nodo preso come parametro
    // e come next null (per poi modificarlo successivamente se necessario)
    let newList = {value: head.value, next: null};
    if (head){
        // qui modifico il next ricorsivamente
        newList.next = listCopy(head.next);
    }
    return newList;
}

// collega la lista b in fondo ad a, modificando i riferimenti 
// di a e non creando nessun nuovo nodo
function listConcat(a, b){
    if (!a || !b) return; // se non ho tutte e due le liste non posso fare nulla
    if(a.next){
        // se a ha un successivo allora richiamo la funzione ricorsivamente
        // per scorrermi la lista fino a quando non ci sara' un successivo
        // quindi sara' il nodo coda
        listConcat(a.next, b);
    }else{
        // se a non ha un successivo (quindi a e' la coda)
        // concateno la lista b mettendo il next della coda di a
        // che punta alla testa di b
        a.next = b;
    }
}

// restituisce un array contenente tutti i valori della lista, 
// nell’ordine in cui compaiono
function listToArray(head){
    if (!head) return null;  // di nuovo, se non ho la lista non faccio nulla
    let myArr = [];
    // inserisco il valore del nodo attuale (inizialmente la testa)
    // nell'array
    if (head.value){
        myArr.push(head.value);
    }
    if (head.next){
        // se c'e' un next allora ricorsivamente richiamo la funzione 
        // e concateno l'array restituito 
        let nextArray = listToArray(head.next);
        myArr = myArr.concat(nextArray);
    }
    return myArr;
}

// Restituisce il nodo alla posizione n (la testa ha posizione 0)
function listNth(head, n){
    if (n<0) return null;
    if (n===0){
        return head;
    }else{
        if (head.next){
            return listNth(head.next, n - 1)
        }
    }
    return null;
}

// restituisce true se la lista e' ordinata in modo non decrescente
function listIsSort(head){
    if (!head.next || !head) return true;
    return head.value <= head.next.value && listIsSort(head.next);
}

// restituisce una nuova lista i cui valori sono il risultato dell'applicazione
// di f ai valori della lista originale
function listMap(head, f){
    if(!head) return null;
    let newList = {value: f(head.value), next: listMap(head.next, f)};
    return newList;
}

// Restituisce true se le due liste sono uguali, ovvero che hanno valori
// uguali nello stesso ordine
function listEquals(l1, l2){
    if (!l1 && !l2) return true;
    // se uno dei due e' vuoto mentre l'altro no allora ritorno false, uso l'or
    // perche tanto con l'if nella riga precedente ho gia escluso il caso in cui
    // tutti e due sono vuoti, in alternativa potrei usare lo xor per escludere quel caso
    if (!l1 || !l2) return false;
    return l1.value === l2.value && listEquals(l1.next, l2.next);

}


// Restituisce una lista ottenuta rimuovendo deleteCountnodi a partire dalla posizione start
// assumento che il primo nodo abbia indice 0
function listSplice(head, start, deleteCount){
    if (!head) return null;
    if(start>0){
        return {value: head.value, next: listSplice(head.next, start - 1, deleteCount)};
    }
    //Punto di rimozione
    if(deleteCount>0){
        return listSplice(head.next, 0, deleteCount - 1);
    }
    return head;
}

let myList = {value: 2, next: {value: 35, next: null}};
let yourList = {value: 5, next: {value: 8, next: null}};

listPush(yourList, 53);
listPush(yourList, 64);
console.log(yourList);
console.log("\n", listToArray(yourList));
console.log("\n", listToArray(listMap(yourList, x => x-2)));
console.log("\n", listEquals(yourList, listCopy(yourList)));


