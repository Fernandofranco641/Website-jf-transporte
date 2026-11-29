// Menu de navegação
const menu = document.querySelector('#menu'),
    nav = document.querySelector('#nav');

menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
}));

// Seleção do serviço
document.querySelectorAll('[data-service]').forEach(a => a.addEventListener('click', () => {
    document.querySelector('[name=servico]').value = a.dataset.service;
}));

// Envio do orçamento pelo WhatsApp
document.querySelector('#quoteform').addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(e.target);
    const msg = `Olá, JF Pereira! Gostaria de solicitar uma cotação.\nNome/empresa: ${d.get('nome')}\nModalidade: ${d.get('servico')}\nOrigem: ${d.get('origem')}\nDestino: ${d.get('destino')}\nDetalhes: ${d.get('detalhes') || 'A combinar'}`;
    window.location.href = 'https://wa.me/5516974014895?text=' + encodeURIComponent(msg);
});

// Ano do rodapé
document.querySelector('#year').textContent = new Date().getFullYear();
