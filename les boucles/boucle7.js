const prompt = require(" prompt-sync")();
let lignes=parseInt( prompt("entrez le nombre de lignes:")),10;
let compteur =0
let nombre= 2;
while( compteur < lignes){
    let ab= true;
    if ( nombre < 2){
        ab = false
    } else {
        for ( let i =2; i <= Math.sqrt(nombre);i++){
            if ( nombre % i ===0 ){
                ab = false;
                break;
                for (let i=2;i <= Math.sqrt(nombre); i++){
                    if( nombre % i === 0){
                        ab = false;
                        break;
                    }
                }
            }
        }
    }
}
