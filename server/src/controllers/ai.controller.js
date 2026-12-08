
import actionFlowGraph from "../services/ai/graph/workflow.js";

export const extractActions = async (req, res) => {
  try {
    const { input } = req.body || {};

    if (!input || typeof input !== "string" || !input.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide text for task extraction",
      });
    }

    if (input.length > 10000) {
      return res.status(400).json({
        success: false,
        message: "Input cannot exceed 10,000 characters",
      });
    }

    const result = await actionFlowGraph.invoke({
      input: input.trim(),
    });

    return res.status(200).json({
      success: true,
      message: "Tasks extracted successfully",
      data: result.executionPlan,
    });
  } catch (error) {
    console.error("AI EXTRACTION ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to extract tasks. Please try again.",
    });
  }
};
