
const botaoMenu = document.querySelector('#btn-menu');
const menu = document.querySelector('.nav');

botaoMenu.addEventListener('click', function () {

    menu.classList.toggle('ativo');

    const menuAberto = menu.classList.contains('ativo');

    botaoMenu.setAttribute('aria-expanded', menuAberto);

    botaoMenu.innerHTML = menuAberto ? '✕' : '☰';

});

// Fecha o menu ao clicar em um link

const linksMenu = document.querySelectorAll('.nav a');

linksMenu.forEach(function(link) {

    link.addEventListener('click', function() {

        menu.classList.remove('ativo');

        botaoMenu.setAttribute('aria-expanded', 'false');

        botaoMenu.innerHTML = '☰';

    });

});

// Formulário de contato demonstrativo

const formulario = document.querySelector('#contact-form');
const feedback = document.querySelector('#feedback');

formulario.addEventListener('submit', function(event) {

    event.preventDefault();

    feedback.textContent = 'Mensagem preenchida com sucesso!';

    formulario.reset();

});
