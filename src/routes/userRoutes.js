const express = require("express");
const userService = require("../services/userService");
const validateInputs = require("../middlewares/validateInputs");
const { login, registration, updateUser, changePassword } = require("../utils/validations/userValidations");
const { successResponse, errorResponse } = require("../utils/responseHandler");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/users/register", validateInputs(registration), async (req, res) => {
  try {
    const { name, surname, email, password, phoneNumber, gender, dateOfBirth } = req.body; // ==> confirmNewPassword is validated in the validation function

    const { user, token } = await userService.registerUser(name, surname, email, password, phoneNumber, gender, dateOfBirth);

    successResponse(res, 201, "User registered successfully", { user, token });
  } catch (e) {
    errorResponse(res, e);
  }
});

router.post("/users/login", validateInputs(login), async (req, res) => {
  const { email, password } = req.body;

  try {
    const userObject = await userService.loginUser(email, password);

    successResponse(res, 200, "Login successfull!", {
      user: userObject.user,
      token: userObject.token,
    });
  } catch (e) {
    errorResponse(res, e);
  }
});

router.get("/users/me", authMiddleware, async (req, res) => {
  try {
    const userData = await userService.fetchUserData(req.user.id);
    successResponse(res, 200, "User data.", userData);
  } catch (e) {
    errorResponse(res, e);
  }
});

router.patch("/users/me", authMiddleware, validateInputs(updateUser), async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, surname, phoneNumber, gender, dateOfBirth } = req.body;

    const updatedUser = await userService.updateUser(userId, name, surname, phoneNumber, gender, dateOfBirth);

    successResponse(res, 200, "User data updated successfully.", { user: updatedUser });
  } catch (e) {
    errorResponse(res, e);
  }
});

router.patch("/users/me/change-password", authMiddleware, validateInputs(changePassword), async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body; // ==> confirmNewPassword is validated in the validation function
    const userId = req.user.id;

    await userService.changePassword(userId, currentPassword, newPassword);

    successResponse(res, 200, "Password changed successfully!");
  } catch (e) {
    errorResponse(res, e);
  }
});

module.exports = router;
