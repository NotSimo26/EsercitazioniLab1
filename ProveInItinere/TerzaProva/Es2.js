function visitaFunzioni(tree,v){
    let res = v;
    // se il tree e' presente allora invoco la funzione presente
    // nella radice, poi ricorsivamente invoco  la funzone col risultato
    // precedente facendo una visita (prima a sinistra e poi a destra)
    if (tree!=null || tree) {
        // se v non e' definito allora lo inizializzo a 0 
        v = v ? v : 0
        res = tree.val(v);
        res = visitaFunzioni (tree.sx, res);
        res = visitaFunzioni (tree.dx, res);
    }
    return res;
}

let tree = {val: x => x + 2, sx : {val: x => x * 3, sx:null, dx:null}, dx : {val: x => x - 1, sx:null, dx:null}}
console.log(visitaFunzioni(tree,5));