const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("db_academia", "root", "123456789", {
    host: "localhost",
    dialect: "mysql",
    logging: false 
});


sequelize.authenticate()
  .then(() => console.log("Conexão com MySQL realizada com sucesso!"))
  .catch(err => console.error("Erro ao conectar no MySQL:", err));

module.exports = sequelize;
