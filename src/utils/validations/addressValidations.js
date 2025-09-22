const { check } = require("express-validator");

// ====== Address validation ======
const createAddress = [
  check("name")
    .trim()
    .notEmpty()
    .withMessage("The name is required.")
    .bail()
    .isLength({ min: 3 })
    .withMessage("The name field must contain at least 3 characters.")
    .bail()
    .isAlpha()
    .withMessage("The name field is not valid."),
  check("surname")
    .trim()
    .notEmpty()
    .withMessage("The surname field is required.")
    .bail()
    .isLength({ min: 3 })
    .withMessage("The surname field must contain at least 3 characters.")
    .bail()
    .isAlpha()
    .withMessage("The surname field is not valid."),
  check("email").trim().toLowerCase().notEmpty().withMessage("The E-mail field is required.").bail().isEmail().withMessage("The E-mail field is invalid."),
  check("phoneNumber")
    .notEmpty()
    .withMessage("The Phone number field is required.")
    .bail()
    .matches(/^\+385\d{8,9}$/)
    .withMessage("The phone number field format is invalid. Valid format is +385XXXXXXXX(X)."),
  check("city").trim().notEmpty().withMessage("The city field is required."),
  check("postalCode").trim().notEmpty().withMessage("The postal code field is required.").bail().isNumeric().withMessage("The postal code field must be a number."),
  check("street").trim().notEmpty().withMessage("The street field is required."),
  check("houseNumber").trim().notEmpty().withMessage("The number field is required.").bail().isNumeric().withMessage("The number field must be a number."),
];

const addressId = [check("addressId").notEmpty().withMessage("The address ID is required.").bail().isInt().withMessage("The address ID must be a positive number.")];

module.exports = {
  createAddress,
  addressId,
};
