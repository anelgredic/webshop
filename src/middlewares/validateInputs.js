const { validationResult, check } = require("express-validator");

// Zajednički middleware za validaciju
const validateInputs = (validations) => {
  return async (req, res, next) => {
    // Provera validacije podataka
    await Promise.all(validations.map((validation) => validation.run(req)));

    // Provera rezultata validacije
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    next();
  };
};

module.exports = validateInputs;
