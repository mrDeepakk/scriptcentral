import mongoose from "mongoose";

const sequenceSchema = new mongoose.Schema({
  sequence_title: String,
  estimated_duration: Number,
  purpose: String,
  order: Number,
  primary_location: String,
  timeframe: String,
  main_character: String,
  visual_style_notes: String,
  tag: String,
  theme: String,
  resolution: String,
  notes: String,
});

const projectSchema = new mongoose.Schema({
  title: String,
  genre: String,
  format: String,
  logline: String,
  template: String,
  sequences: [sequenceSchema],
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Project", projectSchema);
