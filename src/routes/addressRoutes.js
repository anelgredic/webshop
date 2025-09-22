const express = require("express");
const addressService = require("../services/addressService");
const validateInputs = require("../middlewares/validateInputs");
const { successResponse, errorResponse } = require("../utils/responseHandler");
const authMiddleware = require("../middlewares/authMiddleware");
const { createAddress, addressId } = require("../utils/Validations/addressValidations");

const router = express.Router();

router.post("/user/addresses", authMiddleware, validateInputs(createAddress), async (req, res) => {
  try {
    const { name, surname, email, phoneNumber, city, postalCode, street, houseNumber, note } = req.body;
    const userId = req.user.id;
    const address = await addressService.addAddress(userId, name, surname, email, phoneNumber, city, postalCode, street, houseNumber, note);

    successResponse(res, 201, "Address added successfully", address);
  } catch (e) {
    errorResponse(res, e);
  }
});

router.get("/user/addresses", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const addresses = await addressService.fetchUserAddresses(userId);

    successResponse(res, 200, "Addresses fetched successfully!", addresses);
  } catch (e) {
    errorResponse(res, e);
  }
});

router.get("/user/addresses/:addressId", authMiddleware, validateInputs(addressId), async (req, res) => {
  try {
    const userId = req.user.id;
    const addressId = req.params.addressId;
    const address = await addressService.getAddressById(userId, addressId);

    successResponse(res, 200, "Address retrieved successfully!", address);
  } catch (e) {
    errorResponse(res, e);
  }
});

router.put("/user/addresses/:addressId", authMiddleware, validateInputs(createAddress), validateInputs(addressId), async (req, res) => {
  try {
    const userId = req.user.id;
    const addressId = req.params.addressId;
    const { name, surname, email, phoneNumber, city, postalCode, street, houseNumber, note } = req.body;

    const updatedAddress = await addressService.updateAddress(userId, addressId, name, surname, email, phoneNumber, city, postalCode, street, houseNumber, note);

    successResponse(res, 200, "Address updated successfully!", updatedAddress);
  } catch (e) {
    errorResponse(res, e);
  }
});

router.delete("/user/addresses/:addressId", authMiddleware, validateInputs(addressId), async (req, res) => {
  try {
    const userId = req.user.id;
    const addressId = req.params.addressId;
    await addressService.deleteAddress(userId, addressId);

    successResponse(res, 200, "Address deleted successfully!");
  } catch (e) {
    errorResponse(res, e);
  }
});

module.exports = router;
