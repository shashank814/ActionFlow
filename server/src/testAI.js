
import "dotenv/config";
import { extractTasks } from "./services/ai/aiService.js";

const testInput = `
We had a project meeting today.

Shashank needs to complete the authentication module by December 8.
Rahul must fix the dashboard bugs by December 6.
We should also update the project documentation.
The dashboard bugs are urgent.
`;

const testAI = async () => {
  try {
    console.log("Starting AI extraction...\n");

    const result = await extractTasks(testInput);

    console.log("AI Extraction Result:\n");
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    console.error("AI Extraction Error:", error);
  }
};

testAI();
