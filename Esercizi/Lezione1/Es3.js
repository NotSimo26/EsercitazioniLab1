const readline = require('readline/promises');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function singOrPlural(value, text, ora) {
    if ((value == 1) || (value == -1)){
        if (ora){
            text += "a";
        }else{
            text += "o";
        }
    }else{
        if (ora){
            text += "e";
        }else{
            text += "i";
        }
    }
    return text;
}

function normalizeTime(seconds) {
    let minutes = 0;
    let hours = 0;

    if (seconds >= 60) {
        minutes = Math.floor(seconds / 60);
        seconds = seconds % 60; // il resto, ovvero i secondi rimanenti dopo averli divisi per 60
    }

    if (minutes >= 60) {
        hours = Math.floor(minutes / 60);
        minutes = minutes % 60;
    }

    let result = "";

    // mi salvo una variabie di risultato, per poi andare a costruirla con le varie parti
    // ovviamente solo nel caso siano valide (maggiori di 0)
    if (hours > 0) {
        result += hours + " " + singOrPlural(hours, "Or", true);
    }
    if (minutes > 0) {
        if (result.length > 0) result += ", ";
        result += minutes + " " + singOrPlural(minutes, "Minut", false);
    }
    if (seconds > 0) {
        if (result.length > 0) result += ", ";
        result += seconds + " " + singOrPlural(seconds, "Second", false);
    }

    return result;
}

async function main() {
    while (true) {
        let seconds = await rl.question('Inserisci i secondi (0 o Vuoto per uscire) : ');
        seconds = Number(seconds);
        if (isNaN(seconds) || seconds < 0) {
            console.log("Valore non valido. Inserisci un numero positivo.\n\r");
            continue;
        }
        if (seconds === 0) {
            break;
        }
        console.log("Tempo Normalizzato:\n\r" + normalizeTime(seconds) + "\n\r");
    }
    rl.close();
}

main();