const prompt = require('prompt-sync')();
let p = [{nome: "Marta", eta: 22}, {nome: "Marta", eta: 23}, {nome: "Paola", eta: 18}, {nome: "Davide", eta: 19}];



console.log(p[0].nome.localeCompare(p[3].nome));