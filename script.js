// Seleciona os elementos do DOM
const openModalBtn = document.getElementById('open-modal-btn');
const closeModalBtn = document.getElementById('close-modal-btn');
const modalOverlay = document.getElementById('modal-overlay');

// Função para abrir o modal
function openModal() {
    modalOverlay.classList.add('active');
}

// Função para fechar o modal
function closeModal() {
    modalOverlay.classList.remove('active');
}

// Adiciona os eventos de clique
openModalBtn.addEventListener('click', openModal);
closeModalBtn.addEventListener('click', closeModal);

// UX extra: Fechar o modal ao clicar fora da caixa (no overlay)
modalOverlay.addEventListener('click', (event) => {
    // Verifica se o clique foi no próprio overlay (fundo)
    // e não em um de seus filhos (a caixa do modal)
    if (event.target === modalOverlay) {
        closeModal();
    }
});