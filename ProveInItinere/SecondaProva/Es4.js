function contaFLista(head, f){
    if(!head) return 0;
    let res = 0;
    if (head.val % 1 != 0){
        // se il valore contenuto nel nodo
        // non e' intero restituisce 0 e quindi
        // non continuera la ricorsione, dato
        // che il passo ricorsivo si trova dopo
        // e a result verra addizionato 0
        return 0;
    }
    // se la funzione in head restituisce true allora aumenta di 1 il risultato
    if (f(head)){
        res += 1;
    }
    // passo ricorsivo
    res += contaFLista(head.next, f);
    return res;
}


let list1 = {val: 5, next: {val: 4, next: {val: 12, next: null}}};
let list2 = {val: 3, next: {val: 7, next: {val: 9, next: null}}};

console.log(contaFLista(list1, (node) => (node.val % 2 == 0)));
console.log(contaFLista(list2, (node) => (node.val > 5)));