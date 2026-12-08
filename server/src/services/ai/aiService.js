
import { ChatGroq } from "@langchain/groq";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { extractionSchema } from "./schemas/taskSchema.js";
import { extractionPrompt } from "./prompts/extractionPrompt.js";

const model = new ChatGroq({
  model: "openai/gpt-oss-120b",
  temperature: 0,
  apiKey: process.env.GROQ_API_KEY,
});


// Defines instructions and inserts dynamic user input.
const prompt = ChatPromptTemplate.fromTemplate(
  extractionPrompt
);

// Specifies the expected structure of the AI response
const structuredModel = model.withStructuredOutput(
  extractionSchema
);

// Connects the prompt and structured model.
const extractionChain = prompt.pipe(structuredModel);

// Executes the chain with actual user input.
export const extractTasks = async (input) => {
  if (!input || typeof input !== "string" || !input.trim()) {
    throw new Error("Please provide valid text for extraction");
  }

  const result = await extractionChain.invoke({
    input: input.trim(),
  });

  return result;
};
