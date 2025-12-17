const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Membro = sequelize.define("Membro", {
  nome: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: true
  },
  telefone: {
    type: DataTypes.STRING,
    allowNull: true
  },
  status: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'inativo'
  }
}, {
  tableName: 'membros',
  freezeTableName: true
});

module.exports = Membro;
