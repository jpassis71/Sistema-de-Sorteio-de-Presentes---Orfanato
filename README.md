# Sorteio de Presentes - Orfanato

Este é um projeto web simples para gerenciar o cadastro e sorteio de presentes para crianças em um orfanato. O sistema permite cadastrar presentes com especificações de faixa etária e gênero, e realizar sorteios baseados nas características de cada criança.

## Funcionalidades

### 1. Gerenciar Presentes (Área Administrativa)
*   **Cadastro de Presentes:** Permite adicionar novos presentes informando:
    *   Nome do presente.
    *   Faixas etárias compatíveis (2-3, 4-5, 6-7, 8-9, 10-11, 12-14 anos).
    *   Gênero (Masculino, Feminino ou Unissex).
*   **Listagem:** Visualização de todos os presentes cadastrados.
*   **Remoção:** Opção para excluir presentes da lista.
*   **Persistência:** Os dados são salvos no `localStorage` do navegador, mantendo os registros mesmo após recarregar a página.

### 2. Realizar Sorteio
*   **Seleção de Criança:** O usuário informa a faixa etária e o sexo da criança.
*   **Sorteio Inteligente:** O sistema seleciona aleatoriamente um presente que seja compatível com a idade e o gênero informado (considerando presentes unissex como compatíveis para ambos os sexos).
*   **Feedback:** Exibe o presente sorteado ou mensagens de erro caso não haja opções compatíveis.

## Como Iniciar o Projeto

Este é um projeto estático (HTML, CSS e JavaScript), portanto não requer instalação de dependências ou servidores complexos.

### Opção 1: Abrir diretamente
1.  Navegue até a pasta do projeto.
2.  Dê um duplo clique no arquivo `index.html`.
3.  O projeto abrirá no seu navegador padrão.

### Opção 2: Usando uma extensão de Live Server (Recomendado para desenvolvimento)
Se você estiver usando o VS Code ou similar:
1.  Abra a pasta do projeto no editor.
2.  Instale a extensão "Live Server".
3.  Clique com o botão direito em `index.html` e selecione "Open with Live Server".

## Estrutura de Arquivos

*   `index.html`: Estrutura principal da página.
*   `style.css`: Estilos e layout da aplicação.
*   `script.js`: Lógica de programação (cadastro, armazenamento e sorteio).

## Tecnologias Utilizadas

*   HTML5
*   CSS3 (Flexbox, Grid, Animações)
*   JavaScript (ES6+, LocalStorage)
