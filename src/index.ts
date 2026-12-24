import {embed} from "./utils/embed.ts";
import { consineSimilarity } from "./utils/cosineSimilarity.ts";
import { VectorRepository } from "./vectorRepository.ts";
import { ragAnswer } from "./utils/ragAnswer.ts";

const vectorRepository = new VectorRepository()

const doc1 = "o prazo de entrega é de 5 dias úteis"
const doc2 = "aceitamos cartão de crédito, boleto e PIX"
const doc3 = "Para cancelar, acesse Configurações > Cancelar pedido"

console.log(await ragAnswer("quantos dias de férias eu posso tirar?", vectorRepository))

// const doc = await embed("Meu nome é Daniel e eu tenho 34 anos");
// const question = await embed("qual a idade de daniel?")

// vectorRepository.insert("faq", doc1, await embed(doc1))
// vectorRepository.insert("faq", doc2, await embed(doc2))
// vectorRepository.insert("faq", doc3, await embed(doc3))

// const input = await embed("qual o prazo de entrega?")

// const results = vectorRepository.search(input, 1)
// // com o 1, faz com que retorne somente a resposta mais próxima

// results.forEach((r) => {
//     console.log(`Score: ${r.score.toFixed(2)} - ${r.chunk}`)
// })