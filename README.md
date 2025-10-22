# Restaurant Page

- Este projeto tem como objetivo praticar a manipulação do DOM e Como trabalhar com o Webpack module bundler, criando dinamicamente uma página inicial para um restaurante. Todo o conteúdo do site é gerado via JavaScript.
- [Visualização (Live Preview)](https://nascimentomatheus1.github.io/restaurant-page/)
 ## Objetivo:
- Criar um site de restaurante com navegação por abas, onde todo o conteúdo é renderizado dinamicamente com JavaScript, e implantá-lo corretamente no GitHub Pages.
## Principais Etapas:
- Criação do package.json e configuração do Webpack.
- Uso de um arquivo .gitignore para excluir node_modules e dist.
- Criação de um template HTML com um cabeçalho contendo botões de navegação (ex: "Home", "Menu", "Contato") e uma div#content vazia.
- O conteúdo inicial é gerado via JavaScript em um módulo separado.

## Lógica de Abas:
- Cada aba (Início, Cardápio, Contato) é um módulo que exporta uma função para criar e estilizar seu conteúdo.
- Event listeners nos botões limpam o conteúdo atual da div#content e carregam o módulo correspondente.
- Criação de um branch gh-pages para hospedagem.

## Habilidades Praticadas:
- Manipulação do DOM
- Como usar o Webpack
- Como usar o npm
- Módulos ES6

##

Essa [tarefa](https://www.theodinproject.com/lessons/node-path-javascript-restaurant-page) faz parte do curso [The Odin Project](https://www.theodinproject.com/about) 

