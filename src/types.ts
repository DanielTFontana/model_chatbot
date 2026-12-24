export type Message = {
    role: "user" | "assistant" | "system"
    content: string
}


export type ValidateResult = {
    isValid:boolean;
    errors: string[]
}

export type RagExample = {
    q:string;
    a:string;
}