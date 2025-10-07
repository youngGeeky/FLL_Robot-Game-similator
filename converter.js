
import { LlamaModel, LlamaContext, LlamaChatSession, getLlama} from "node-llama-cpp";
import { role_prompt } from "./prompt.js";
import path from "path";
import { fileURLToPath } from "url";

// Fix for __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const llama = await getLlama();
const modelPath = path.join(__dirname, "models", "llama-3-8b-instruct.Q4_K_M.gguf");

async function main() {
   const model = new LlamaModel({
      modelPath: modelPath,
      nCtx: 1024,
      nGpuLayers: 0, 
      useMmap: true,
      useMlock: false,
      vocabOnly: false,
      embedding: false,
      enableLogging: true
   });

   const context = new LlamaContext({ model });
   const session = new LlamaChatSession({ context });

   const response = await session.prompt(role_prompt);
   console.log(response);
}

main();



