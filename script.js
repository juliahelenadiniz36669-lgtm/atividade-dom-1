const titulo = document.querySelector('#titulo');
const botao = document.querySelector('#btn-mudar');

let tamanhoAtual = 300;
// # => id
// . => class
botao.addEventListener('click', () => {
    titulo.innerText = "Dom Manipulado com sucesso!";
    titulo.style.color = 'purple';
    document.body.style.backgroundColor = "#f0f0f0";

});

window.addEventListener('keydown', (event) => {
    console.log("Você apertou a tecla: " + event.key); 
});

const caixaMagica = document.querySelector('#caixa-magica');

document.addEventListener('keydown', (event) => {
    const tecla = event.key.toLowerCase(); 

    caixaMagica.innerHTML = `<p>${event.key}</p>`;
    if (tecla === 'r') {
        caixaMagica.style.backgroundColor = 'red';
    } else if (tecla === 'b') {
        caixaMagica.style.backgroundColor = 'blue';
    } else if (tecla === 'g') {
        caixaMagica.style.backgroundColor = 'green';
    } else if (event.key === 'Enter') {
        tamanhoAtual += 50;
        caixaMagica.style.width = tamanhoAtual + 'px';
        caixaMagica.style.height = tamanhoAtual + 'px';
    } else if (event.key === 'Shift') {
        tamanhoAtual -= 50;
        caixaMagica.style.width = tamanhoAtual + 'px';
        caixaMagica.style.height = tamanhoAtual + 'px';
    } else if (event.key === 'Backspace') {
        caixaMagica.innerText = "";
    }
});
