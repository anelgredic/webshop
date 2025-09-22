const { check } = require("express-validator");
const moment = require("moment");

// ====== Register validation ======
const registration = [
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
  check("password").notEmpty().withMessage("The password field is required.").bail().isLength({ min: 8 }).withMessage("The password must contain at least 8 characters."),
  check("confirmPassword")
    .notEmpty()
    .withMessage("The confirm password field is required.")
    .bail()
    .isLength({ min: 8 })
    .withMessage("The confirm password must contain at least 8 characters.")
    .bail()
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error("The passwords do not match.");
      }
      return true;
    }),
  check("phoneNumber")
    .notEmpty()
    .withMessage("The Phone number field is required.")
    .bail()
    .matches(/^\+385\d{8,9}$/)
    .withMessage("The phone number field format is invalid. Valid format is +385XXXXXXXX(X)."),

  check("gender")
    .trim()
    .toLowerCase()
    .notEmpty()
    .withMessage("The gender field is required.")
    .bail() // Ako pol nije popunjen, ne proveravaj dalje
    .custom((value) => {
      if (value !== "male" && value !== "female") {
        throw new Error("Gender must be either 'male' or 'female'.");
      }
      return true;
    }),

  check("dateOfBirth")
    .notEmpty()
    .withMessage("The date of birth field is required.")
    .bail()
    .custom((value) => {
      const isValid = moment(value, "YYYY-MM-DD", true).isValid();
      if (!isValid) {
        throw new Error("Invalid date format. Use YYYY-MM-DD.");
      }
      return true;
    }),
];

// ====== Login validation ======
const login = [
  check("email").trim().toLowerCase().notEmpty().withMessage("The E-mail field is required."),
  check("password").notEmpty().withMessage("The password field is required.").isLength({ min: 8 }).withMessage("The password must contain at least 8 characters."),
];

// ====== Update user validation ======
const updateUser = [
  check("name").trim().notEmpty().withMessage("The name is required.").bail().isLength({ min: 3 }).withMessage("The name field must contain at least 3 characters."),
  check("surname").trim().notEmpty().withMessage("The surname field is required.").bail().isLength({ min: 3 }).withMessage("The surname field must contain at least 3 characters."),
  check("phoneNumber")
    .notEmpty()
    .withMessage("The Phone number field is required.")
    .bail()
    .matches(/^\+385\d{8,9}$/)
    .withMessage("The phone number field format is invalid. Valid format is +385XXXXXXXX(X)."),

  check("gender")
    .trim()
    .toLowerCase()
    .notEmpty()
    .withMessage("The gender field is required.")
    .bail() // Ako pol nije popunjen, ne proveravaj dalje
    .custom((value) => {
      if (value !== "male" && value !== "female") {
        throw new Error("Gender must be either 'male' or 'female'.");
      }
      return true;
    }),

  check("dateOfBirth")
    .notEmpty()
    .withMessage("The date of birth field is required.")
    .bail()
    .custom((value) => {
      const isValid = moment(value, "YYYY-MM-DD", true).isValid();
      if (!isValid) {
        throw new Error("Invalid date format. Use YYYY-MM-DD.");
      }
      return true;
    }),
];

// ====== Change password validation ======
const changePassword = [
  check("currentPassword").notEmpty().withMessage("The current password is required.").bail().isLength({ min: 8 }).withMessage("The current password must contain at least 8 characters."),
  check("newPassword").notEmpty().withMessage("The new password is required.").bail().isLength({ min: 8 }).withMessage("The new password must contain at least 8 characters."),
  check("confirmNewPassword")
    .notEmpty()
    .withMessage("The confirm password is required.")
    .bail()
    .isLength({ min: 8 })
    .withMessage("The password must contain at least 8 characters.")
    .bail()
    .custom((value, { req }) => {
      if (value !== req.body.newPassword) {
        throw new Error("Passwords do not match.");
      }
      return true;
    }),
];

module.exports = {
  registration,
  login,
  updateUser,
  changePassword,
};
