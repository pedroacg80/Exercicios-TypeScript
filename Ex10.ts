// Crie um tipo Produto com:
// nome (string)
// preco (number)
// emPromocao (boolean)

type Produto = {
    nome: string;
    Preco: number;
    emPromocao: boolean;
}

const TV = { nome: "Televisao", Preco: 1000, emPromocao: true }

function calcularPrecoFinal(Produto: Produto) {
    if (Produto.emPromocao) {
        let promocao = Produto.Preco / 10
        Produto.Preco = Produto.Preco - promocao;

        // Produto.Preco = Produto.Preco - (Produto.Preco * 0.1)
        console.log(`O produto ${Produto.nome} está em promoção, custando apenas : ${Produto.Preco}`)
    }
    else
        console.log(`O produto ${Produto.nome} não possuí promoção`)
}

calcularPrecoFinal(TV);


// const calc = (Prod: Produto) => { Prod.emPromocao ? console.log(Prod.Preco = Prod.Preco - (Prod.Preco * 0.10)) : console.log(Prod.Preco = Prod.Preco) }
// calc(TV);