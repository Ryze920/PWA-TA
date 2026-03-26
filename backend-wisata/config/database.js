const { Sequelize } = require("sequelize");

// Menggunakan SQLite (file database akan otomatis terbuat dengan nama 'wisata.sqlite')
const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "./wisata.sqlite",
});

module.exports = sequelize;
