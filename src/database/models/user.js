"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      User.belongsToMany(models.Product, {
        through: "Wishlist",
        as: "favorites",
        foreignKey: "userId",
        otherKey: "productId",
      });

      User.hasMany(models.Address, {
        foreignKey: "userId",
        as: "addresses",
      });

      User.hasMany(models.ShopOrder, {
        foreignKey: "userId",
        as: "orders",
      });

      User.hasOne(models.Cart, {
        foreignKey: "userId",
        as: "cart",
      });
    }
  }
  User.init(
    {
      name: {
        allowNull: false,
        type: DataTypes.STRING,
      },
      surname: {
        allowNull: false,
        type: DataTypes.STRING,
      },
      email: {
        allowNull: false,
        type: DataTypes.STRING,
      },
      password: {
        allowNull: false,
        type: DataTypes.STRING,
      },
      phoneNumber: {
        allowNull: false,
        type: DataTypes.STRING,
      },
      gender: {
        allowNull: false,
        type: DataTypes.ENUM("male", "female"),
      },
      dateOfBirth: {
        allowNull: false,
        type: DataTypes.DATEONLY,
      },
      isVerified: {
        allowNull: false,
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      role: {
        allowNull: false,
        type: DataTypes.ENUM("user", "admin"),
        defaultValue: "user",
      },
    },
    {
      sequelize,
      modelName: "User",
    }
  );
  return User;
};
