import type { Message } from "../types.ts"
export function stitchContext(
    params:{
        summary?:string;
        userProfile?:string;
        recentMessages: Message[];
    }
){
    const stitched: Message[] = [];

    if(params.summary) {
        stitched.push({role:"user", content: `Resumo das conversas anteriores?\n${params.summary}`})
        stitched.push({role: "assistant", content :"entendido, vou continuar a partir desse ponto"})
    }

    if(params.userProfile) {
        stitched.push({role:"user", content:`Perfil do usuáro:\n${params.userProfile}`})
        stitched.push({role:"assistant", content:"Entendido."})
    }

    return [
        ...stitched,
        ...params.recentMessages
    ]
}
// a ideia é coletar o perfil da pessoa e mensagens anteriores e adicionar mais contexto a conversa