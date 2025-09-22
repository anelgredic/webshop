"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Product extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Product.belongsTo(models.Subcategory, {
        foreignKey: "subcategoryId",
        as: "subcategory",
      });

      Product.belongsToMany(models.User, {
        through: "Wishlist",
        as: "wishlistedBy",
        foreignKey: "productId",
        otherKey: "userId",
      });

      Product.hasMany(models.CartItem, {
        foreignKey: "productId",
        as: "cartItems",
      });

      Product.hasMany(models.OrderItem, {
        foreignKey: "productId",
        as: "orderItems",
      });
    }
  }
  Product.init(
    {
      subcategoryId: {
        allowNull: true,
        type: DataTypes.INTEGER,
        references: { model: "Subcategories", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "SET NULL",
      },
      productName: {
        allowNull: false,
        type: DataTypes.STRING,
      },
      description: {
        allowNull: true,
        type: DataTypes.TEXT,
      },
      currentPrice: {
        allowNull: false,
        type: DataTypes.FLOAT,
      },
      oldPrice: {
        allowNull: true,
        type: DataTypes.FLOAT,
      },
      quantityInStock: {
        allowNull: false,
        type: DataTypes.INTEGER,
      },
      coverImageUrl: {
        allowNull: true,
        type: DataTypes.STRING,
      },
    },
    {
      sequelize,
      modelName: "Product",
    }
  );
  return Product;
};
