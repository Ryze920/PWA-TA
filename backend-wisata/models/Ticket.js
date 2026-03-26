const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Ticket = sequelize.define("Ticket", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4, // Generate ID unik otomatis
    primaryKey: true,
  },
  guestName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  ticketType: {
    type: DataTypes.STRING, // Misal: "Reguler" atau "Bundling"
    allowNull: false,
  },
  visitDate: {
    type: DataTypes.DATEONLY, // Tanggal kedatangan
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM("PENDING", "PAID", "USED"),
    defaultValue: "PAID", // Anggap PAID dulu untuk simulasi, nanti integrasi payment gateway
  },
  qrCodeString: {
    type: DataTypes.TEXT, // String unik untuk dijadikan QR
    allowNull: true,
  },
});

module.exports = Ticket;
