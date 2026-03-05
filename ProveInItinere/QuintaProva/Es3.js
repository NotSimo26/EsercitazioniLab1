class Elemento{
    val;
    next;
    constructor(val){
        this.val = val;
        this.next = undefined;
    }
}

function *calcola(testa, f){
    let res = 1;
    // non l'ho fatto ricorsivo per comodita
    while(testa){
        res *= f(testa.val);
        testa = testa.next;
        yield res;
    }
}