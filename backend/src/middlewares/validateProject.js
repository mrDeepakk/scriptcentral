// middlewares/validateProject.js
export const validateProject = (req, res, next) => {
  const { title, genre, format, logline, template, sequences } = req.body;

  if (!title || !genre || !format || !logline || !template) {
    return res.status(400).json({
      error: "Project fields missing: title, genre, format, logline, template are required"
    });
  }

  if (!Array.isArray(sequences) || sequences.length === 0) {
    return res.status(400).json({
      error: "Sequences must be a non-empty array"
    });
  }

  for (let i = 0; i < sequences.length; i++) {
    const seq = sequences[i];
    if (
      !seq.sequence_title ||
      !seq.estimated_duration ||
      !seq.purpose ||
      seq.order === undefined
    ) {
      return res.status(400).json({
        error: `Sequence at index ${i} is missing required fields: sequence_title, estimated_duration, purpose, order`
      });
    }
  }

  next();
};
