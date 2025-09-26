const prompt = require("prompt-sync")()
let table=[]
for(let i=1; i<=3;i++){
    table.push(prompt("entrez trois mots"))
}
let chaine= prompt("entrez une autre mot")
for (let j=1;j<=table.length;j++){
    if(table[j]==chaine){
        console.log("valeur exist en indix",j)
    }
}