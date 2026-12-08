
import mongoose from "mongoose";

const planSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },

    sourceText: {
      type: String,
      required: true,
    },

    summary: {
      type: String,
      default: "",
    },

    executionNotes: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

const planModel = mongoose.model("Plan", planSchema);

export default planModel;
