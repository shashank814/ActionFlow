import { StateGraph, Annotation, START, END } from "@langchain/langgraph";

import {
  extractActionsNode,
  validateActionsNode,
  buildPlanNode,
} from "./nodes.js";

const ActionFlowState = Annotation.Root({
  input: Annotation(),
  extraction: Annotation(),
  validatedData: Annotation(),
  executionPlan: Annotation(),
});

const workflow = new StateGraph(ActionFlowState)
  .addNode("extract_actions", extractActionsNode)
  .addNode("validate_actions", validateActionsNode)
  .addNode("build_plan", buildPlanNode)

  .addEdge(START, "extract_actions")
  .addEdge("extract_actions", "validate_actions")
  .addEdge("validate_actions", "build_plan")
  .addEdge("build_plan", END);

const actionFlowGraph = workflow.compile();

export default actionFlowGraph;
