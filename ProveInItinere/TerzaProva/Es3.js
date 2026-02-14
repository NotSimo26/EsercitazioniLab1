// rimuove il nodo successivo alla testa della lista head
function listRemove(head){
    if (!head) return;
    if (head.next){
        head.next = head.next.next; // concateno l'head al next del next (se e' vuoto va a null) 
    }
}

function filtraLista(head){
    if (!head) return 0;
    let removed = 0;
    if (head.value % 1 === 0 && head.value % 2 === 0){ // se e' intero e pari
        head = head.next; // rimuovo la testa e la inizializzo come il next
        removed += 1;
    }
    if (head && head.next){
        let res  = filtraLista(head.next);
        console.log(res)
        head.next = res.head;
        removed = res.removed;
    }
    return {head, removed};
}

let myList = {value: 2, next: {value: 5, next: {value: 8, next:{value: 6, next: {value: 3, next : null}}}}};