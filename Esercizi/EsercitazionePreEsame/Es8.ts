type Successo<T> = {
    stato: "successo",
    dati: T
}
type Errore = {
    stato: "errore",
    messaggio: string
}
type RispostaAPI<T> = Successo<T> | Errore;
interface Utente {
    id:number,
    nome:string
}
interface Prodotto {
    id:number,
    prezzo:number
}

function elaboraRisposta<T>(risposta:RispostaAPI<T>){
    switch(risposta.stato){
        case "successo":
            console.log("Ricevuto oggetto: \n", risposta.dati)
            return;
        case "errore":
            console.log("Errore: ", risposta.messaggio)
            return;
        default:
            const exhaustiveCheck: never = risposta;
            return exhaustiveCheck;
    }
}