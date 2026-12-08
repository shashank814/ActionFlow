
import { extractTasks } from "../aiService.js";
import { extractionSchema } from "../schemas/taskSchema.js";

// Node 1: Extract actionable tasks using Groq
export const extractActionsNode = async (state) => {
  const result = await extractTasks(state.input);

  return {
    extraction: result,
  };
};

// Node 2: Validate the AI response using Zod
export const validateActionsNode = async (state) => {
  const validatedData = extractionSchema.parse(state.extraction);

  return {
    validatedData,
  };
};

// Node 3: Build the final execution plan
export const buildPlanNode = async (state) => {
  const { summary, tasks, executionNotes } = state.validatedData;

  const sortedTasks = [...tasks].sort((a, b) => {
    const priority = { high: 1, medium: 2, low: 3 };

    return priority[a.priority] - priority[b.priority];
  });

  return {
    executionPlan: {
      summary,
      tasks: sortedTasks,
      executionNotes,
    },
  };
};
