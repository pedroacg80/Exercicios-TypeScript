//Crie um array de números e uma função que retorna a soma deles.

const numeros: number[] = [1, 2, 3, 4, 5];

function somaArray(arr: number[])  {
    let soma: number = 0;
    for(let i = 0; i < numeros.length; i++ )
    {
        soma += numeros[i];
    }
 
}

somaArray(numeros );