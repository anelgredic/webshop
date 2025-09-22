"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ShopOrder extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      ShopOrder.belongsTo(models.User, {
        foreignKey: "userId",
        as: "user",
      });

      ShopOrder.hasMany(models.OrderItem, {
        foreignKey: "shopOrderId",
        as: "orderItems",
      });
    }
  }
  ShopOrder.init(
    {
      userId: {
        allowNull: true,
        type: DataTypes.INTEGER,
        references: {
          model: "Users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "SET NULL",
      },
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
      phoneNumber: {
        allowNull: false,
        type: DataTypes.STRING,
      },
      city: {
        allowNull: false,
        type: DataTypes.STRING,
      },
      postalCode: {
        allowNull: false,
        type: DataTypes.STRING,
      },
      street: {
        allowNull: false,
        type: DataTypes.STRING,
      },
      houseNumber: {
        allowNull: false,
        type: DataTypes.STRING,
      },
      note: {
        allowNull: true,
        type: DataTypes.TEXT,
      },
      shippingCost: {
        allowNull: false,
        type: DataTypes.FLOAT,
      },
      orderTotal: {
        allowNull: false,
        type: DataTypes.FLOAT,
      },
      status: {
        type: DataTypes.ENUM("pending", "completed", "cancelled"),
        defaultValue: "pending",
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "ShopOrder",
    }
  );
  return ShopOrder;
};
