const validateRequest = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      error: error.details.map(d => d.message).join(', ')
    });
  }
  next();
};

module.exports = validateRequest;
