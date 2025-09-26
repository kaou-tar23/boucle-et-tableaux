const prompt = require("prompt-synctabl")()
let table =[]
for (let i=1; i<8; i++){
    table.push(prompt("entrer un nombre"))
}
let user= prompt("donner une autre valeur")
for ( let j=0; j<=table.length; j ++){
    if( table[j] == user){
        console.log("valeur exist en indix",j)
    }
}