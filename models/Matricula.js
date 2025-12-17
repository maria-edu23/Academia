const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Membro = require("./Membro");
const Plano = require("./Plano");

const Matricula = sequelize.define("Matricula", {
  membro_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'membros',
      key: 'id'
    }
  },
  plano_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'planos',
      key: 'id'
    }
  },
  data_inicio: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  data_vencimento: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  status: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'ativa'
  }
}, {
  tableName: 'matriculas',
  freezeTableName: true
});

// Associações
Matricula.belongsTo(Membro, { foreignKey: 'membro_id', as: 'membro' });
Matricula.belongsTo(Plano, { foreignKey: 'plano_id', as: 'plano' });

Membro.hasMany(Matricula, { foreignKey: 'membro_id', as: 'matriculas' });
Plano.hasMany(Matricula, { foreignKey: 'plano_id', as: 'matriculas' });

module.exports = Matricula;
