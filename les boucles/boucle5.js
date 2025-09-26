const prompt = require("prompt-sync")();
let nb = prompt (" entre un entier nombre")
let a, b =0
while (nb >0){
     a = nb % 10
      b = b*10+a
      nb=parseInt(nb/10)
}
console.log (b)