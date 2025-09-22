"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Subcategory extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Subcategory.belongsTo(models.Category, {
        foreignKey: "categoryId",
        as: "category",
      });

      Subcategory.hasMany(models.Product, {
        foreignKey: "subcategoryId",
        as: "products",
      });
    }
  }
  Subcategory.init(
    {
      categoryId: {
        allowNull: true,
        type: DataTypes.INTEGER,
        references: { model: "Categories", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "SET NULL",
      },
      name: {
        allowNull: false,
        type: DataTypes.STRING,
      },
    },
    {
      sequelize,
      modelName: "Subcategory",
    }
  );
  return Subcategory;
};
