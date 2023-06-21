# Componente Modal com JavaScript Puro

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

Um componente de janela modal (popup) reutilizável, construído do zero utilizando apenas HTML, CSS e JavaScript (vanilla), sem a necessidade de frameworks ou bibliotecas externas.

## ✨ Features

-   **Estrutura Simples:** HTML limpo e semântico para o conteúdo e para o modal.
-   **Manipulação do DOM:** O JavaScript controla a visibilidade do modal adicionando e removendo uma classe CSS.
-   **Animações Suaves:** Utiliza transições de CSS para efeitos de fade-in no fundo (overlay) и scale-up no conteúdo do modal, criando uma experiência de usuário agradável.
-   **Múltiplas Formas de Fechar:** O modal pode ser fechado de três maneiras:
    1.  Clicando no botão 'X'.
    2.  Clicando na área escura fora da caixa de conteúdo.
    3.  (Pode ser implementado) Pressionando a tecla 'Esc'.

## ▶️ Como Executar

Este é um projeto puramente de front-end. Não há servidor para iniciar ou dependências para instalar.

1.  Navegue até a pasta do projeto no seu explorador de arquivos.
2.  Dê um duplo clique no arquivo `index.html`.
3.  A página será aberta no seu navegador padrão.

## ⚙️ Como Testar

1.  Clique no botão "Abrir Modal". Verifique se o modal aparece com a animação.
2.  Clique no botão 'X' no canto superior direito do modal. Ele deve fechar suavemente.
3.  Abra o modal novamente.
4.  Clique na área escura (overlay) ao redor da caixa de conteúdo. O modal deve fechar.