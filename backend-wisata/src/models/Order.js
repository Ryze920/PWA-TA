// src/models/Order.js
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Order = sequelize.define(
  "Order",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    userId: {
      type: DataTypes.UUID,
      allowNull: true,
    },

    guestName: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    guestEmail: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    guestPhone: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    claimStatus: {
      type: DataTypes.ENUM("UNCLAIMED", "CLAIMED"),
      defaultValue: "UNCLAIMED",
    },

    claimToken: {
      type: DataTypes.TEXT,
      allowNull: true,
      unique: true,
    },

    refId: {
      type: DataTypes.UUID,
      allowNull: false,
    },

    refType: {
      type: DataTypes.ENUM("ticket", "destination", "banner"),
      allowNull: false,
    },

    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    location: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    price: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    qty: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },

    total: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    visitDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },

    visitTime: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    status: {
      type: DataTypes.ENUM("PENDING", "PAID", "USED", "CANCELLED"),
      defaultValue: "PENDING",
    },

    paymentStatus: {
      type: DataTypes.ENUM("UNPAID", "PAID", "FAILED", "EXPIRED"),
      defaultValue: "UNPAID",
    },

    inclusions: {
      type: DataTypes.JSONB,
      defaultValue: [],
    },

    image: {
      type: DataTypes.JSONB,
      allowNull: true,
    },

    qrToken: {
      type: DataTypes.TEXT,
      allowNull: true,
      unique: true,
    },
    midtransOrderId: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    snapToken: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    snapRedirectUrl: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = Order;
