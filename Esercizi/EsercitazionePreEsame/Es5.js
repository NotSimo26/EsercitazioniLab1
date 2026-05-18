function deepCopyObj(a, b) {
    for (let key in b) {
        if (typeof b[key] === "object" && b[key] !== null) {
            a[key] = new b[key].constructor();
            deepCopyObj(a[key], b[key]);
        } else {
            a[key] = b[key];
        }
    }
}
class IllegalOptionsError extends Error{
    #key;
    constructor(key){
        super("La proprieta': " + key 
            + " E' gia presente e non si puo modificare!");
        this.#key = key;
    }
}

class Fabbrica{
    static #nFabbriche;
    #nProdotti;
    #prodotto;
    constructor(prodotto){
        if (typeof(Fabbrica.#nFabbriche) === "number"){
            Fabbrica.#nFabbriche+=1;
        }else{
            Fabbrica.#nFabbriche = 1;
        }
        this.#nProdotti = 0;
        this.#prodotto = {};
        deepCopyObj(this.#prodotto, prodotto);
    }
    produci(opzioni){
        let res = {};
        let newOptions = {}
        deepCopyObj(res, this.#prodotto);
        deepCopyObj(newOptions, opzioni);
        for(let key in newOptions){
            if (key in this.#prodotto){
                throw new IllegalOptionsError(key);
            }
            res[key] = newOptions[key];
        }
        this.#nProdotti+=1;
        return res;
    }
    get nFabbriche(){
        return Fabbrica.#nFabbriche
    }
    get nProdotti(){
        return this.#nProdotti;
    }
}

var f1=new Fabbrica({modello: "500"})
console.log(f1.nFabbriche)
console.log(f1.nProdotti)
