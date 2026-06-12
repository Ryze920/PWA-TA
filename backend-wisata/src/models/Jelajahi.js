const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Jelajahi = sequelize.define(
  "Jelajahi",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    type: {
      type: DataTypes.STRING,
      defaultValue: "jelajahi",
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    lokasi: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    contact: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    sosialMedia: {
      type: DataTypes.JSONB,
      allowNull: true,
    },

    category: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    rating: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
    },

    priceRange: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    distance: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    tags: {
      type: DataTypes.JSONB,
      defaultValue: [],
    },

    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    image: {
      type: DataTypes.JSONB,
      allowNull: true,
    },

    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    tableName: "Jelajahi",
    freezeTableName: true,
    timestamps: true,
  },
);

module.exports = Jelajahi;
