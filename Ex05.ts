//Crie uma função saudacao que recebe um nome opcional e retorna:
// "Olá, visitante" se não tiver nome
// "Olá, [nome]" se tiver

function Saudacao(Nome: string){
    if(Nome)
    {
        console.log("Olá," + Nome);
    }
    else
    {
        console.log("Ola, visitante");
    }
    
}
Saudacao("");