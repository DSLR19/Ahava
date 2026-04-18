// MENU TOGGLE RESPONSIVO
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// FECHAR MENU QUANDO CLICAR EM UM LINK
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// FECHAR MENU QUANDO CLICAR FORA
document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar')) {
        navMenu.classList.remove('active');
    }
});

// SCROLL SUAVE
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ANIMAÇÃO DE ENTRADA DOS ELEMENTOS QUANDO ENTRAM NA TELA
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideInLeft 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// OBSERVA OS CARDS
document.querySelectorAll('.servico-card, .portfolio-item, .depoimento-card').forEach(card => {
    observer.observe(card);
});

// EFEITO DE TRANSIÇÃO SUAVE ENTRE SEÇÕES
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 15px rgba(123, 44, 191, 0.15)';
    } else {
        navbar.style.boxShadow = '0 4px 15px rgba(123, 44, 191, 0.1)';
    }
});

// ========================
// LIGHTBOX GALLERY
// ========================
function abrirGaleria(element) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = lightbox.querySelector('.lightbox-image');

    // Copia o conteúdo do elemento clicado
    lightboxImage.innerHTML = element.innerHTML;

    // Adiciona a classe active para mostrar
    lightbox.classList.add('active');

    // Impede scroll do fundo
    document.body.style.overflow = 'hidden';
}

function fecharGaleria() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Fechar lightbox ao clicar na imagem também
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        fecharGaleria();
    }
});

// ========================
// CARROSSEL DE DEPOIMENTOS - REMOVIDO (Depoimentos agora são fixos)
// ========================
// Todos os 5 depoimentos são exibidos permanentemente em grid

// ========================
// FILTROS DE PORTFÓLIO
// ========================
const filtrosBtns = document.querySelectorAll('.filtro-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filtrosBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove a classe active de todos os botões
        filtrosBtns.forEach(b => b.classList.remove('active'));
        // Adiciona ao botão clicado
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        // Filtra os itens
        portfolioItems.forEach(item => {
            if (filter === 'todos' || item.getAttribute('data-category') === filter) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.animation = 'slideInUp 0.6s ease forwards';
                }, 50);
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// ========================
// CALCULADORA DE ORÇAMENTO
// ========================
function calcularOrcamento() {
    const servico = parseFloat(document.getElementById('servico').value) || 0;
    const quantidade = parseInt(document.getElementById('quantidade').value) || 1;
    const extras = parseFloat(document.getElementById('extras').value) || 0;

    const total = (servico * quantidade) + extras;
    const resultado = document.getElementById('resultado');

    resultado.textContent = `R$ ${total.toFixed(2)}`;

    // Animação de mudança
    resultado.style.animation = 'none';
    setTimeout(() => {
        resultado.style.animation = 'slideInUp 0.3s ease';
    }, 10);
}

function abrirWhatsappComOrcamento() {
    const servico = document.getElementById('servico');
    const quantidade = document.getElementById('quantidade').value;
    const resultado = document.getElementById('resultado').textContent;

    const servicoText = servico.options[servico.selectedIndex].text;
    const mensagem = `Olá! Gostaria de solicitar um orçamento para o seguinte serviço:\n\n• Serviço: ${servicoText}\n• Quantidade: ${quantidade} unidade(s)\n• Valor estimado: ${resultado}\n\nFico no aguardo do retorno. Obrigado!`;
    const url = `https://wa.me/5532988928177?text=${encodeURIComponent(mensagem)}`;
    window.open(url, '_blank');
}

console.log('✨ Personaliza - Site com melhorias carregado com sucesso!');

