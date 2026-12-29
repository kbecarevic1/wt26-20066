const Sequelize = require("sequelize");

const sequelize = new Sequelize("wt10", "root", "", {
    host: "localhost",
    dialect: "mysql",
    logging: false
});

module.exports = sequelize;
