export function menuPageLoad(){
    const content = document.getElementById('content');
    content.innerHTML = '';
    const documentFragment = document.createDocumentFragment();

    const menu = document.createElement('div');
    menu.id = 'menu';

    const pratos = [
        [
            'Bolinho de Mandoca com Requeijão Cremoso',
            'Bolinhos crocantes de mandoca recheados com requeijão da casa, servidos com melado de gengibre.'
        ],
        [
            'Carpaccio de Abóbora com Nozes e Queijo Coalho', 
            'Fatias finas de abóbora assada, cobertas com nozes caramelizadas, queijo coalho grelhado e um fio de azeite de manjericão.'
        ],
        [
            'Risotto de Funghi com Pupunha Defumada', 
            'Risotto cremoso com funghi secos, pupunha defumada e finalizado com parmesão e salsinha.'
        ],
        [
            'Peixe na Telha com Pirão de Coco', 
            'Filé de robalo grelhado na telha de barro, acompanhado de pirão de coco cremoso e arroz de açafrão.'
        ],
        [
            'Carne de Cordeiro na Cachaça', 
            'Medalhões de cordeiro marinados em cachaça de alambique, servidos com purê de inhape e legumes grelhados.'
        ],
        [
            'Pudim de Aipim com Calda de Laranja Caramelizada',
            'Pudim delicado de aipim com calda de laranja caramelizada e raspas de limão siciliano.'
        ],
    ]
    for(const [nome, descricao] of pratos){
        const div = document.createElement('div');
        div.classList.add('pratos');
        const h2 = document.createElement('h2');
        h2.innerText = nome;
        const p = document.createElement('p');
        p.innerText = descricao;
        div.append(h2);
        div.append(p);
        documentFragment.append(div);  
    }

    menu.append(documentFragment);
    content.append(menu);
}
