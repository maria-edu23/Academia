const { Membro, Matricula } = require('../models');

const MembroController = {

  // Criar novo membro
  async store(req, res) {
    try {
      const { nome, email, telefone } = req.body;
      await Membro.create({ nome, email, telefone, status: 'inativo' });
      res.redirect('/');
    } catch (error) {
      console.error(error);
      res.status(400).send('Erro ao criar membro.');
    }
  },

  // Atualizar membro
  async update(req, res) {
    try {
      const { id, nome, email, telefone, status } = req.body;
      const membro = await Membro.findByPk(id);
      if (!membro) return res.status(404).send('Membro não encontrado.');

      await membro.update({ nome, email, telefone, status });
      res.redirect('/');
    } catch (error) {
      console.error(error);
      res.status(400).send('Erro ao atualizar membro.');
    }
  },

  // Deletar membro
  async destroy(req, res) {
    try {
      const { id } = req.params;
      const membro = await Membro.findByPk(id);
      if (!membro) return res.status(404).send('Membro não encontrado.');

      const matriculaAtiva = await Matricula.findOne({ where: { membro_id: membro.id, status: 'ativa' } });
      if (matriculaAtiva) return res.status(400).send('Não é possível deletar membro com matrícula ativa.');

      await membro.destroy();
      res.redirect('/');
    } catch (error) {
      console.error(error);
      res.status(400).send('Erro ao deletar membro.');
    }
  }

};

module.exports = MembroController;
