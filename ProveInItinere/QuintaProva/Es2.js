class FondiInsufficienti extends Error{}
class Movimento{
    tipo;
    importo;
    causale;
    constructor(tipo,importo,causale){
        this.tipo = tipo;
        this.importo = importo;
        this.causale = causale;
    }
}
class Caveau{
    #owner;
    #saldo;
    #movimenti;
    static #transazioni = [];
    constructor(owner, saldoIniziale){
        if(typeof(owner)!= "string" || owner === "" || typeof(saldoIniziale)!="number"){
            throw new TypeError();
        }
        if(saldoIniziale<0){
            saldoIniziale = 0
        }
        this.#owner = owner;
        this.#saldo = saldoIniziale;
        this.#movimenti = [];
    }
    get saldo(){
        return this.#saldo;
    }
    versa(n, causale){
        if (n>0 && typeof(causale) == "string"){
            this.#saldo += n;
            const movimento = new Movimento("V", n, causale);
            this.#movimenti.unshift(movimento);
            Caveau.#transazioni.unshift([movimento, this]);
        }else{
            throw new TypeError();
        }
    }
    preleva(n, causale){
        if (this.#saldo<n){
            throw new FondiInsufficienti();
        }
        if (n>0 && typeof(causale) == "string"){
            this.#saldo -= n;
            const movimento = new Movimento("P", n, causale);
            this.#movimenti.unshift(movimento);
            Caveau.#transazioni.unshift([movimento, this]);
        }else{
            throw new TypeError();
        }   
    }
    estratto(k=10){
        let res = [];
        for (let i = 0; i<Math.min(k, this.#movimenti.length); i++){
            // Restituisco una copia dell'oggetto movimento, cosi
            // l'indirizzo e' diverso e non si possono modificare i valori
            res.push(new Movimento(
                this.#movimenti[i].tipo, 
                this.#movimenti[i].importo,
                this.#movimenti[i].causale
            ));
        }
        return res;
    }
    
    static transazioni (){
        let res = [];
        for (let i = 0; i<Caveau.#transazioni.length; i++){
            // Restituisco una copia dell'oggetto movimento, cosi
            // l'indirizzo e' diverso e non si possono modificare i valori
            const movimentoCopy = new Movimento(
                Caveau.#transazioni[i][0].tipo, 
                Caveau.#transazioni[i][0].importo,
                Caveau.#transazioni[i][0].causale
            )
            res.push([movimentoCopy, Caveau.#transazioni[i][1]]);
        }
        return res;
    }
}
let cav = new Caveau("Simo", 234)
cav.preleva(20, "Test")
cav.preleva(30, "ciao")
cav.versa(10, "er")

console.log(cav.estratto(1));
let a = Caveau.estratto()
console.log(Caveau.transazioni())
a[0][0].importo = 99999999
a[0][0].causale = "HACKERATO!+!+!+!+"
console.log(Caveau.transazioni())
