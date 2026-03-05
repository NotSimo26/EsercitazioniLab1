// ho scritto questa funzione per fare un deep copy di un array,
// la metto fuori la classe perche' comunque e' una funzione util
// e non e' strettamente correlata alla classe pacco.
function deepCopy(inputArray) {
	let res = [];
    for (let i = 0; i<inputArray.lenght; i++){
        if (Array.isArray(inputArray[i])){
            res.push(deepCopy(inputArray[i]));
        }else{
            res.push(inputArray[i]);
        }
    }
	return res;
}

class ModificaNonConsentita extends Error{
    constructor(id, stato){
        super("Modifica non consentita del pacco con id " + id + " e stato " + stato);

    }
}
class StatoNonValido extends Error{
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
        this.#eventi.push([new Date(), "CREATO"]);
    }
    #impostaStato(stato){
        this.#stato = stato;
        this.#eventi.push([new Date(), stato]);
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
    get logs (){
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

var p = new Pacco("IT001", 2.5);
  console.log(p.stato)
  p.peso = 3.0; // Modifica consentita
  console.log(p.peso); // Output:

  p.avanza("casc");
console.log(p.stato); // Output: IN_TRANSITO