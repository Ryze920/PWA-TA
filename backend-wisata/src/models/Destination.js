const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Destination = sequelize.define(
  "Destination",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    type: {
      type: DataTypes.STRING,
      defaultValue: "destination",
    },

    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    location: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    category: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    price: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    maxPassengers: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    duration: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "-+ 3 jam",
    },

    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    route: {
      type: DataTypes.JSONB,
      defaultValue: [],
    },

    facilities: {
      type: DataTypes.JSONB,
      defaultValue: [],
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
    timestamps: true,
  },
);

module.exports = Destination;
