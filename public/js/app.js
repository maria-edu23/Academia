document.addEventListener('DOMContentLoaded', () => {
    showSection('planos');

    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                fecharModal(modal.id);
            }
        });
    });
});


/**
  @param {string} sectionId - O ID da seção a ser exibida (ex: 'planos', 'membros', 'matriculas').
 */
function showSection(sectionId) {
    
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });

    
    const targetSection = document.getElementById(`secao-${sectionId}`);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    
    document.querySelectorAll('.sidebar ul a').forEach(link => {
        link.classList.remove('active');
    });

    const activeLink = document.querySelector(`.sidebar ul a[onclick*="${sectionId}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
}


/**
 * Abre um modal, adicionando a classe 'active'.
 * @param {string} modalId - O ID do elemento modal (ex: 'modalPlano').
 */
function abrirModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; 
    }
}

/**
 * Fecha um modal, removendo a classe 'active'.
 * @param {string} modalId - O ID do elemento modal.
 */
function fecharModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function abrirModalPlano() {
    document.getElementById('tituloModalPlano').textContent = 'Novo Plano';
    document.getElementById('formPlano').action = '/planos';
    document.getElementById('planoId').value = '';
    document.getElementById('formPlano').reset();
    abrirModal('modalPlano');
}

function abrirModalMembro() {
    document.getElementById('tituloModalMembro').textContent = 'Novo Membro';
    document.getElementById('formMembro').action = '/membros';
    document.getElementById('membroId').value = '';
    document.getElementById('formMembro').reset();
    abrirModal('modalMembro');
}

function abrirModalMatricula() {
    document.getElementById('tituloModalMatricula').textContent = 'Nova Matrícula';
    document.getElementById('formMatricula').action = '/matriculas';
    document.getElementById('matriculaId').value = '';
    document.getElementById('formMatricula').reset();
    abrirModal('modalMatricula');
}



function editarPlano(id, nome, preco, duracao_meses) {
    document.getElementById('tituloModalPlano').textContent = 'Editar Plano';
    document.getElementById('formPlano').action = `/planos/${id}/editar`;
    
    document.getElementById('planoId').value = id;
    document.getElementById('planoNome').value = nome;
    document.getElementById('planoPreco').value = preco;
    document.getElementById('planoDuracao').value = duracao_meses;

    abrirModal('modalPlano');
}

function editarMembro(id, nome, email, status) {
    document.getElementById('tituloModalMembro').textContent = 'Editar Membro';
    document.getElementById('formMembro').action = `/membros/${id}/editar`;
    
    document.getElementById('membroId').value = id;
    document.getElementById('membroNome').value = nome;
    document.getElementById('membroEmail').value = email;
    document.getElementById('membroStatus').value = status; // Define o valor do <select>

    abrirModal('modalMembro');
}


function editarMatricula(id, membro_id, plano_id, data_inicio, status) {
    document.getElementById('tituloModalMatricula').textContent = 'Editar Matrícula';
    document.getElementById('formMatricula').action = `/matriculas/${id}/editar`;
    
    document.getElementById('matriculaId').value = id;
    
    document.getElementById('matriculaMembro').value = membro_id;
    document.getElementById('matriculaPlano').value = plano_id;
    
    document.getElementById('matriculaData').value = data_inicio; // formato YYYY-MM-DD

    abrirModal('modalMatricula');
}