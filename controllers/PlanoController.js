const { Plano, Matricula } = require('../models');

const PlanoController = {

  async store(req, res) {
    try {
      const { nome, duracao_meses, preco } = req.body;
      await Plano.create({ nome, duracao_meses: parseInt(duracao_meses), preco: parseFloat(preco) });
      res.redirect('/');
    } catch (error) {
      console.error(error);
      res.status(400).send('Erro ao criar plano.');
    }
  },

  async update(req, res) {
    try {
      const { id, nome, duracao_meses, preco } = req.body;
      const plano = await Plano.findByPk(id);
      if (!plano) return res.status(404).send('Plano não encontrado.');

      await plano.update({ nome, duracao_meses: parseInt(duracao_meses), preco: parseFloat(preco) });
      res.redirect('/');
    } catch (error) {
      console.error(error);
      res.status(400).send('Erro ao atualizar plano.');
    }
  },

  async destroy(req, res) {
    try {
      const { id } = req.params;
      const plano = await Plano.findByPk(id);
      if (!plano) return res.status(404).send('Plano não encontrado.');

      const matriculaAssociada = await Matricula.findOne({ where: { plano_id: plano.id } });
      if (matriculaAssociada) return res.status(400).send('Não é possível deletar plano com matrículas associadas.');

      await plano.destroy();
      res.redirect('/');
    } catch (error) {
      console.error(error);
      res.status(400).send('Erro ao deletar plano.');
    }
  }

};

module.exports = PlanoController;
