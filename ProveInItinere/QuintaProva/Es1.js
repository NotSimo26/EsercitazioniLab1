// ho scritto questa funzione per fare un deep copy di un array,
// la metto fuori la classe perche' comunque e' una funzione util
// e non e' strettamente correlata alla classe pacco.
function deepCopy(inputArray) {
	let res = [];
    for (let i = 0; i<inputArray.length; i++){
        if (Array.isArray(inputArray[i])){
            res.push(deepCopy(inputArray[i]));
        }else{
            res.push(inputArray[i]);
        }
    }
	return res;
}

class ModificaNonConsentita extends Error{
    #id;
    #stato;
    constructor(id, stato){
        super("Modifica non consentita del pacco con id " + id + " e stato " + stato);
        this.#id = id;
        this.#stato = stato;

    }
    get id(){
        return this.#id;
    }
    get stato(){
        return this.#stato;
    }
}
class StatoNonValido extends Error{
}
class CatenaDelFreddoRotta extends Error{
}

class Pacco {
    #id;
    #peso;
    #stato;
    #eventi;
    constructor(id, peso){
        this.#id = id;
        this.#peso = peso;
        this.#stato = "CREATO";
        this.#eventi = [];
    }
    #impostaStato(stato){
        this.#stato = stato;
        this.#eventi.unshift([new Date(), stato]);
    }
    avanza(stato){   
        switch(stato){
            case"CREATO":
                this.#impostaStato(stato);
                break;
            case"IN_TRANSITO":
                this.#impostaStato(stato);
                break;
            case"CONSEGNATO":
                this.#impostaStato(stato);
                break;
            case"BLOCCATO":
                this.#impostaStato(stato);
                break;
            default:
                throw new StatoNonValido();
        }

    }
    get id (){
        return this.#id;
    }
    get peso (){
        return this.#peso; 
    }
    get stato (){
        return this.#stato;
    }
    get eventi (){
        // restituisco una deep copy dell'array
        // eventi, in modo tale che sia effettivamente
        // solo in lettura, dato che gli array sono passati
        // per riferimento.
        return deepCopy(this.#eventi);
    }
    set peso (peso){
        if (this.#stato === "CREATO"){
            this.#peso = peso;
        }else{
            throw new ModificaNonConsentita(this.#id, this.#stato);
        }
    }
}
class PaccoRefrigerato extends Pacco{
    #temperatura_minima;
    #temperatura_massima;
    #temperatura_attuale;
    constructor(id, peso, temperatura_minima, temperatura_massima){
        super(id, peso);
        if (temperatura_minima >= temperatura_massima){
            throw new RangeError("Temperatura minima maggiore o uguale di quella massima");
        }
        this.#temperatura_massima = temperatura_massima;
        this.#temperatura_minima = temperatura_minima;
    }
    get temperatura_minima(){
        return this.#temperatura_minima;
    }
    get temperatura_massima(){
        return this.#temperatura_massima;
    }
    get temperatura_attuale(){
        return this.#temperatura_attuale;
    }
    set temperatura_attuale(t){
        if (t<=this.#temperatura_massima && t>=this.#temperatura_minima){
            this.#temperatura_attuale = t;
        }else{
            this.avanza("BLOCCATO");
            throw new CatenaDelFreddoRotta();
        }
    }

}

class PaccoFreezer extends PaccoRefrigerato{
    constructor(id, peso, tempMin){
        super(id, peso, tempMin, 0);
    }
}

function aggiorna(pacchi_refrigerati, temperatura){
    let res = [];
    for (let i = 0; i<pacchi_refrigerati.length; i++){
        try{
            pacchi_refrigerati[i].temperatura_attuale = temperatura;
        }catch(e){
            if (e instanceof CatenaDelFreddoRotta){
                res.push(pacchi_refrigerati[i]);
            }
        }
    }
    return res;
}
function *bloccati(pacchi){
    for(let i = 0; i<pacchi.length; i++){
        if(pacchi[i] && !(pacchi[i] instanceof PaccoRefrigerato) && pacchi[i].stato === "BLOCCATO"){
            yield pacchi[i];
        } 
    }
}