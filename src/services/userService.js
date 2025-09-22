const db = require("../database/models/index");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const CustomError = require("../utils/customError");

class User {
  constructor(db) {
    this.db = db;
  }

  // ====== User registration and login ======

  async registerUser(name, surname, email, password, phoneNumber, gender, dateOfBirth) {
    await this.checkForExistingEmail(email);

    const hashedPassword = await this.hashPassword(password);

    const user = await this.db.User.create({ name, surname, email, password: hashedPassword, phoneNumber, gender, dateOfBirth });
    const token = this.generateAuthToken(user);

    return { user: this.getUserData(user), token };
  }

  async loginUser(email, inputPassword) {
    const user = await this.checkEmail(email);

    await this.checkPassword(inputPassword, user.password);
    const token = this.generateAuthToken(user);

    return { user: this.getUserData(user), token };
  }

  async checkForExistingEmail(email) {
    const user = await this.db.User.findOne({ where: { email } });
    if (user) {
      throw new CustomError("User already exists with the same email!", 409);
    }
  }

  async checkEmail(email) {
    const user = await this.db.User.findOne({ where: { email } });
    if (!user) {
      throw new CustomError("The data does not match any account.", 401);
    }
    return user;
  }

  async checkPassword(inputPassword, hashedUserPassword) {
    const isMatch = await bcrypt.compare(inputPassword, hashedUserPassword);
    if (!isMatch) {
      throw new CustomError("The data does not match any account.", 401);
    }
  }

  hashPassword(password) {
    const hashedPassword = bcrypt.hash(password, 8);
    return hashedPassword;
  }

  generateAuthToken(user) {
    const secret = process.env.JWT_SECRET || ""; // Resava se na drugi nacin. Prazan string da se ne javlja problem undefined
    const claims = { id: user.id, email: user.email, role: user.role };
    const token = jwt.sign(claims, secret, { expiresIn: "7d" });

    return token;
  }

  getUserData(user) {
    return {
      id: user.id,
      name: user.name,
      surname: user.surname,
      email: user.email,
      phoneNumber: user.phoneNumber,
      gender: user.gender,
      dateOfBirth: user.dateOfBirth,
    };
  }

  // ===== Fetch user data =====
  async fetchUserData(userId) {
    const user = await this.getUserById(userId);
    return this.getUserData(user);
  }

  // ====== User data update ======

  async updateUser(userId, name, surname, phoneNumber, gender, dateOfBirth) {
    const user = await this.getUserById(userId);

    const updatedUser = await user.update({ name, surname, phoneNumber, gender, dateOfBirth });
    return this.getUserData(updatedUser);
  }

  // ====== Change password ======

  async changePassword(userId, currentPassword, newPassword) {
    const user = await this.getUserById(userId);
    await this.validatePassword(currentPassword, user.password);

    const hashedPassword = await this.hashPassword(newPassword);
    return await user.update({ password: hashedPassword });
  }

  async validatePassword(currentPassword, hashedUserPassword) {
    const isMatch = await bcrypt.compare(currentPassword, hashedUserPassword);
    if (!isMatch) {
      throw new CustomError("Invalid password!", 400);
    }
  }

  async getUserById(userId) {
    const user = await this.db.User.findByPk(userId);
    if (!user) {
      throw new CustomError("User not found!", 404);
    }
    return user;
  }
}

module.exports = new User(db);
