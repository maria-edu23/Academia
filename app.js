const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const sequelize = require('./config/db');

const app = express();

// Configurações
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Importando controllers
const { Membro, Plano, Matricula } = require('./models');

// Importando rotas
const matriculaRoutes = require('./routes/matriculaRoutes');
const membroRoutes = require('./routes/membrosRoutes');
const planoRoutes = require('./routes/planoRoutes');

app.use('/matriculas', matriculaRoutes);
app.use('/membros', membroRoutes);
app.use('/planos', planoRoutes);

// Rota principal - dashboard
app.get('/', async (req, res) => {
  try {
    const membros = await Membro.findAll({ order: [['nome', 'ASC']] });
    const planos = await Plano.findAll({ order: [['nome', 'ASC']] });
    const matriculas = await Matricula.findAll({
      include: [
        { model: Membro, as: 'membro' },
        { model: Plano, as: 'plano' }
      ],
      order: [['data_inicio', 'DESC']]
    });

    res.render('index', { membros, planos, matriculas });
  } catch (error) {
    console.error(error);
    res.status(500).send('Erro ao carregar dashboard.');
  }
});

// Sincronizando banco e iniciando servidor
sequelize.sync({ alter: true })
  .then(() => {
    console.log('Banco sincronizado com sucesso!');
    app.listen(3000, () => {
      console.log('Servidor rodando em http://localhost:3000');
    });
  })
  .catch(err => console.error('Erro ao sincronizar banco:', err));
