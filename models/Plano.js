const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Plano = sequelize.define("Plano", {
  nome: {
    type: DataTypes.STRING,
    allowNull: false
  },
  duracao_meses: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  preco: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  }
}, {
  tableName: 'planos',
  freezeTableName: true
});

module.exports = Plano;
