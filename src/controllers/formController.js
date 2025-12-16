exports.handleSubmit = (req, res) => {
  const { name, email } = req.body;
  // Process the data, e.g., save to database (not implemented here)
  res.render('success', { name, email });
};