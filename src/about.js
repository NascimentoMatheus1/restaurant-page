export function aboutPageLoad(){
    const content = document.getElementById('content');
    content.innerHTML = '';
    const documentFragment = document.createDocumentFragment();

    const about = document.createElement('div');
    about.id = 'about';

    const elements = [
        [
            'Sabor & História',
            `
                Um lugar acolhedor que une a tradição da culinária regional com toques contemporâneos. Localizado em um casarão restaurado do século XIX, o Sabor & História oferece uma experiência gastronômica única, 
                com ingredientes frescos e receitas que contam histórias. O ambiente rústico e sofisticado é perfeito para jantares em família, encontros românticos ou reuniões especiais.
            `
        ],
        [
            'Localização',
             `
                Rua da Ladeira, 123 – Centro Histórico <br>
                Cidade das Artes, SC – Brasil <br>
                CEP: 12345-678
             `
        ],
        [
            'Contato',
            `
                Telefone: (47) 3456-7890
                E-mail: contato@saborhistoria.com.br
                Site: www.saborhistoria.com.br
                Redes Sociais: @saborhistoria (Instagram e Facebook)
            `
        ]
    ]
    for(const [h2Text, pText] of elements){
        const div = document.createElement('div');
        const h2 = document.createElement('h2');
        h2.innerText = h2Text;
        const p = document.createElement('p');
        p.innerText = pText;
        div.append(h2);
        div.append(p);
        documentFragment.append(div);  
    }

    about.append(documentFragment);
    content.append(about);
}