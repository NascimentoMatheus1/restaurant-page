import "./styles.css";
import logoImage from "./images/logo.png";
import { menuPageLoad } from "./menu";
import { aboutPageLoad } from "./about";

const homeButton = document.getElementById('home-btn');
const menuButton = document.getElementById('menu-btn');
const aboutButton = document.getElementById('about-btn');

const content = document.getElementById('content');

homeButton.addEventListener('click', (e) => {
    e.preventDefault();
    initialPageLoad();
})

menuButton.addEventListener('click', (e) => {
    e.preventDefault();
    menuPageLoad();
})

aboutButton.addEventListener('click', (e) => {
    e.preventDefault();
    aboutPageLoad();
})

function initialPageLoad(){
    content.innerHTML = '';

    const documentFragment = document.createDocumentFragment();
    const home = document.createElement('div');
    home.id = 'home'

    const h2 = document.createElement('h2');
    h2.innerText = 'Melhor restaurante do mundo';

    const p1 = document.createElement('p');
    p1.innerText = 'Feito com amor desde 1998';

    const image = document.createElement('img');
    image.src = logoImage;

    const p2 = document.createElement('p');
    p2.innerText = 'Faça um pedido';
    documentFragment.append(h2);
    documentFragment.append(p1);
    documentFragment.append(image);
    documentFragment.append(p2);
    home.append(documentFragment);
    content.append(home);
}

initialPageLoad();