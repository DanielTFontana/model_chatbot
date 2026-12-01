import * as readline from "node:readline/promises";
import { streamResponse } from "./utils/streamResponse.ts";
import * as crypto from "node:crypto";
import { ContextWindow } from "./contextWindow.ts";
import { MessageRepository } from "./messageRepository.ts";
import { maybeCompress } from "./utils/meybeCompress.ts";
import { stitchContext } from "./utils/stitchContext.ts";
import { validateInput } from "./utils/validateInput.ts";
import { validateOutput } from "./utils/validateOutput.ts";

const systemPrompt = process.argv[2];

const windowId = process.argv[3] || crypto.randomUUID();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
const contextWindow = new ContextWindow();
const messageRepository = new MessageRepository();

const initialMessages = messageRepository.load(windowId);
initialMessages?.forEach((message) => {
  contextWindow.restore(message.role, message.content);
});

while (true) {
  const userPrompt = await rl.question(
    "Digite sua pergunta (ou 'sair' para encerrar): ",
  );
  if (userPrompt.toLocaleLowerCase() === "sair") {
    console.log("Encerrando o chatbot. Até logo!");
    break;
  }

  const inputResult = validateInput(userPrompt, ["senha", "pix", "cpf", "cnh", "cartao de credito", "env", ",.env"])
  if(!inputResult.isValid){
    console.log("Entrada inválida", inputResult.errors.join(", "));
    continue
  }

  messageRepository.save(windowId, contextWindow.addUserMessage(userPrompt));

  const compressed = await maybeCompress(contextWindow);
  const stitched = stitchContext({
    recentMessages: compressed,
  })

  process.stdout.write(
    "Assistente: Estou gerando a resposta, aguarde por favor... \n",
  );

  const fullResponse = await streamResponse(
    compressed,
    systemPrompt,
  );

  const outputResult = validateOutput(fullResponse, ["eu acho que você deveria fazer", "o me conselho para você é"])
  if(!outputResult.isValid){
    console.log("Entrada inválida", outputResult.errors.join(", "));
    continue
  }

  if (fullResponse && !fullResponse.endsWith("\n")) {
    process.stdout.write("\n");
  }
  messageRepository.save(
    windowId,
    contextWindow.addAssistantMessage(fullResponse),
  );
}

console.log("id da sessão: ", windowId)
rl.close();
