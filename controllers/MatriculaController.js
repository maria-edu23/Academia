const { Membro, Plano, Matricula } = require('../models');

const MatriculaController = {

  // Criar nova matrícula
  async store(req, res) {
    try {
      const { membro_id, plano_id, data_inicio } = req.body;
      const plano = await Plano.findByPk(plano_id);
      if (!plano) return res.status(404).send('Plano não encontrado.');

      const [ano, mes, dia] = data_inicio.split('-').map(n => parseInt(n));
      
      const inicio = new Date(Date.UTC(ano, mes - 1, dia)); 
      
      const data_vencimento = new Date(inicio);
data_vencimento.setMonth(inicio.getMonth() + parseInt(plano.duracao_meses));

      await Matricula.create({
        membro_id: parseInt(membro_id),
        plano_id: parseInt(plano_id),
        data_inicio: inicio, 
        data_vencimento,
        status: 'ativa'
      });

      await Membro.update({ status: 'ativo' }, { where: { id: membro_id } });

      res.redirect('/');
    } catch (error) {
      console.error(error);
      res.status(400).send('Erro ao criar matrícula.');
    }
  },

  // Atualizar matrícula
  async update(req, res) {
    try {
      const { membro_id, plano_id, data_inicio, status, id } = req.body;
      const matricula = await Matricula.findByPk(id);
      if (!matricula) return res.status(404).send('Matrícula não encontrada.');

      const plano = await Plano.findByPk(plano_id);
      if (!plano) return res.status(404).send('Plano não encontrado.');
      
      const [ano, mes, dia] = data_inicio.split('-').map(n => parseInt(n));
      const inicio = new Date(Date.UTC(ano, mes - 1, dia));      
      const data_vencimento = new Date(inicio);
      data_vencimento.setMonth(data_vencimento.getMonth() + parseInt(plano.duracao_meses));
      

      await matricula.update({
        membro_id: parseInt(membro_id),
        plano_id: parseInt(plano_id),
        data_inicio: inicio, 
        data_vencimento,
        status
      });

      await Membro.update({ status: status === 'ativa' ? 'ativo' : 'inativo' }, { where: { id: membro_id } });

      res.redirect('/');
    } catch (error) {
      console.error(error);
      res.status(400).send('Erro ao atualizar matrícula.');
    }
  },

  // Deletar matrícula
  async destroy(req, res) {
    try {
      const { id } = req.params;
      const matricula = await Matricula.findByPk(id);
      if (!matricula) return res.status(404).send('Matrícula não encontrada.');

      await matricula.destroy();

      const membroAtivo = await Matricula.findOne({ where: { membro_id: matricula.membro_id, status: 'ativa' } });
      if (!membroAtivo) await Membro.update({ status: 'inativo' }, { where: { id: matricula.membro_id } });

      res.redirect('/');
    } catch (error) {
      console.error(error);
      res.status(400).send('Erro ao deletar matrícula.');
    }
  },

  // Retornar matrícula em JSON
  async json(req, res) {
    try {
      const { id } = req.params;
      const matricula = await Matricula.findByPk(id, {
        include: [Membro, Plano]
      });
      if (!matricula) return res.status(404).json({ error: 'Matrícula não encontrada.' });

      res.json(matricula);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Erro ao buscar matrícula.' });
    }
  }

};

module.exports = MatriculaController;