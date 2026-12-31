function validateProfile(req, res, next) {
  const body = req.body || {};

  const fields = [
    'name',
    'email',
    'professional_title'
  ];

  for (const field of fields) {
    if (typeof body[field] !== 'string' ||
      body[field].trim() === '') {
      return res.status(400).json({
        error: `${field} is required`
      });
    }
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(body.email)) {
    return res.status(400).json({
      error: 'Invalid email format'
    });
  }

  if (body.name.length > 100 ||
    body.email.length > 150 ||
    body.professional_title.length > 100) {
    return res.status(400).json({
      error: 'Field length exceeds allowed limit'
    });
  }

  if (body.bio !== undefined &&
    body.bio !== null &&
    typeof body.bio !== 'string') {
    return res.status(400).json({
      error: 'Bio must be a string'
    });
  }

  next();
}

module.exports = validateProfile;