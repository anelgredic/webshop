"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Products", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      subcategoryId: {
        allowNull: true,
        type: Sequelize.INTEGER,
        references: { model: "Subcategories", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "SET NULL",
      },
      productName: {
        allowNull: false,
        type: Sequelize.STRING,
      },
      description: {
        allowNull: true,
        type: Sequelize.TEXT,
      },
      currentPrice: {
        allowNull: false,
        type: Sequelize.FLOAT,
      },
      oldPrice: {
        allowNull: true,
        type: Sequelize.FLOAT,
      },
      quantityInStock: {
        allowNull: false,
        type: Sequelize.INTEGER,
      },
      coverImageUrl: {
        allowNull: true,
        type: Sequelize.STRING,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("Products");
  },
};
