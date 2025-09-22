const db = require("../database/models/index");
const CustomError = require("../utils/customError");

class Address {
  constructor(db) {
    this.db = db;
  }
  async addAddress(userId, name, surname, email, phoneNumber, city, postalCode, street, houseNumber, note) {
    await this.addressLimit(userId, 3);
    const address = await this.db.Address.create({
      userId,
      name,
      surname,
      email,
      phoneNumber,
      city,
      postalCode,
      street,
      houseNumber,
      note,
    });
    return address;
  }

  async fetchUserAddresses(userId) {
    const addresses = await this.db.Address.findAll({
      where: { userId },
    });

    return addresses;
  }

  async getAddressById(userId, addressId) {
    const address = await this.findAddressById(userId, addressId);
    return address;
  }

  async updateAddress(userId, addressId, name, surname, email, phoneNumber, city, postalCode, street, houseNumber, note) {
    const address = await this.findAddressById(userId, addressId);
    const updatedAddress = await address.update({
      name,
      surname,
      email,
      phoneNumber,
      city,
      postalCode,
      street,
      houseNumber,
      note,
    });
    return updatedAddress;
  }

  async deleteAddress(userId, addressId) {
    const address = await this.findAddressById(userId, addressId);
    await address.destroy();
    return address;
  }

  async addressLimit(userId, limitNum) {
    const addressCount = await this.db.Address.count({
      where: { userId },
    });
    if (addressCount >= limitNum) {
      throw new CustomError(`Address limit reached! You can only have ${limitNum} addresses.`, 400);
    }
  }

  async findAddressById(userId, addressId, transaction = null) {
    const address = await this.db.Address.findOne({
      where: { userId, id: addressId },
    });

    if (!address) {
      throw new CustomError("Address not found!", 404);
    }

    return address;
  }
}

module.exports = new Address(db);
