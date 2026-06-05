// src/models/OfflineDailySale.js

const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const OfflineDailySale = sequelize.define(
  "OfflineDailySale",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    salesDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      unique: true,
    },

    cashAmount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },

    qrisAmount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },

    transferAmount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },

    otherAmount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },

    totalAmount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },

    note: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    createdBy: {
      type: DataTypes.UUID,
      allowNull: true,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = OfflineDailySale;
