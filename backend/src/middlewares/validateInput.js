export const validateScriptInput = (req, res, next) => {
  const { title, genre, format, logline, template } = req.body;
  if (!title || !genre || !format || !logline || !template) {
    return res.status(400).json({ error: "All fields are required: title, genre, format, logline, template" });
  }
  next();
};
