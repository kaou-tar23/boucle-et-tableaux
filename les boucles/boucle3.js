

let somme = 0;
let max = 0;
let num;

do {
    num = Number(prompt("Entrez un nombre : "));

    if (num > 100 && num > 0) {
        somme += num;
    }

    if (num > max) {
        max = num;
    }

} while (num !== 0);

console.log("Somme :", somme);
console.log("Max :", max);


