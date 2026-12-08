import planModel from "../models/plan.model.js";
import taskModel from "../models/task.model.js";

export const createPlan = async (req, res) => {
  let createdPlan = null;

  try {
    const { title, sourceText, summary, executionNotes, tasks } =
      req.body || {};

    if (
      !title?.trim() ||
      !sourceText?.trim() ||
      !Array.isArray(tasks) ||
      tasks.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Title, source text and at least one task are required",
      });
    }

    // Create the plan
    createdPlan = await planModel.create({
      userId: req.user._id,
      title: title.trim(),
      sourceText: sourceText.trim(),
      summary: summary || "",
      executionNotes: Array.isArray(executionNotes) ? executionNotes : [],
    });

    // Create tasks linked to the plan
    const taskDocuments = tasks.map((task, index) => ({
      userId: req.user._id,
      planId: createdPlan._id,
      title: task.title,
      description: task.description || "",
      priority: task.priority || "medium",
      dueDate: null,
      dueDateText: task.dueDate || null,
      assignee: task.assignee || null,
      sourceExcerpt: task.sourceExcerpt || "",
      status: "todo",
      order: index,
    }));

    const savedTasks = await taskModel.insertMany(taskDocuments);

    return res.status(201).json({
      success: true,
      message: "Plan saved successfully",
      data: {
        plan: createdPlan,
        tasks: savedTasks,
      },
    });
  } catch (error) {
    // Remove the plan if task creation failed
    if (createdPlan) {
      await Plan.findByIdAndDelete(createdPlan._id);
    }

    console.error("CREATE PLAN ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to save plan",
    });
  }
};


export const getPlans = async (req, res) => {
  try {
    const plans = await planModel.find({
      userId: req.user._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: plans.length,
      data: plans,
    });
  } catch (error) {
    console.error("GET PLANS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve plans",
    });
  }
};


export const getPlanById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: "Invalid plan ID",
      });
    }

    const plan = await planModel.findOne({
      _id: id,
      userId: req.user._id,
    });

    if (!plan) {
      return res.status(404).json({
        success: false,
        message: "Plan not found",
      });
    }

    const tasks = await taskModel.find({
      planId: plan._id,
      userId: req.user._id,
    }).sort({ order: 1 });

    return res.status(200).json({
      success: true,
      data: {
        plan,
        tasks,
      },
    });
  } catch (error) {
    console.error("GET PLAN ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve plan",
    });
  }
};



export const deletePlan = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: "Invalid plan ID",
      });
    }

    const plan = await planModel.findOne({
      _id: id,
      userId: req.user._id,
    });

    if (!plan) {
      return res.status(404).json({
        success: false,
        message: "Plan not found",
      });
    }

    await taskModel.deleteMany({
      planId: plan._id,
      userId: req.user._id,
    });

    await planModel.findByIdAndDelete(plan._id);

    return res.status(200).json({
      success: true,
      message: "Plan and associated tasks deleted successfully",
    });
  } catch (error) {
    console.error("DELETE PLAN ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete plan",
    });
  }
};
