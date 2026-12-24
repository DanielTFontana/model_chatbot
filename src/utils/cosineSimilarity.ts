export function consineSimilarity(a:number[], b: number[]):number {
    const dot = a.reduce((sum, ai, i) => sum + ai * b[i], 0);
    const normA = Math.sqrt(a.reduce((sum,ai) => sum + ai * ai, 0));
    const normB = Math.sqrt(b.reduce((sum, bi) => sum + bi * bi, 0));
    return dot / (normA * normB);
}
// função de buscar de simularidade para construi os embeddings 
// embeddings são listas de números — chamadas de vetores — que representam dados como textos, imagens ou áudios em um espaço matemático de várias dimensões