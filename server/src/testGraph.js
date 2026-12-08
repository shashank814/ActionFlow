
import "dotenv/config";
import actionFlowGraph from "./services/ai/graph/workflow.js";

const testInput = `
We had a project meeting today.

Shashank needs to complete the authentication module by December 8.
Rahul must fix the dashboard bugs by December 6.
We should also update the project documentation.
The dashboard bugs are urgent.
`;

const testGraph = async () => {
  try {
    console.log("Starting ActionFlow LangGraph workflow...\n");

    const result = await actionFlowGraph.invoke({
      input: testInput,
    });

    console.log("Final Execution Plan:\n");

    console.log(
      JSON.stringify(result.executionPlan, null, 2)
    );
  } catch (error) {
    console.error("LangGraph Error:", error);
  }
};

testGraph();
