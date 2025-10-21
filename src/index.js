import "./styles.css";
import logoImage from "./images/logo.png";
const content = document.getElementById('content')

function initialPageLoad(){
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
    home.appendChild(h2);
    home.appendChild(p1);
    home.appendChild(image);
    home.appendChild(p2);
    content.appendChild(home);
}

initialPageLoad();