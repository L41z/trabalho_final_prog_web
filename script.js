// 1. Seleção dos elementos do DOM
const carrossel = document.querySelector('.carrossel');
const trilho = document.querySelector('.carrossel-trilho');
const slides = document.querySelectorAll('.slide');
const btnAnterior = document.querySelector('#btn-anterior');
const btnProximo = document.querySelector('#btn-proximo');
const indicadores = document.querySelectorAll('.indicador');

// 2. Estado inicial
let indiceAtual = 0;
const totalSlides = slides.length;
let intervaloAutoplay;

// 3. Função central que atualiza a interface
const atualizarCarrossel = () => {
    // Move o trilho horizontalmente com base no índice atual
    const deslocamento = -indiceAtual * 100;
    trilho.style.transform = `translateX(${deslocamento}%)`;

    // Atualiza a classe 'ativo' nos indicadores
    indicadores.forEach((indicador, index) => {
        indicador.classList.toggle('ativo', index === indiceAtual);
    });

    // Atualiza a classe 'ativo' nos slides para animações CSS
    slides.forEach((slide, index) => {
        slide.classList.toggle('ativo', index === indiceAtual);
    });
};

// 4. Função de navegação com loop infinito
const irParaSlide = (novoIndice) => {
    if (novoIndice < 0) {
        indiceAtual = totalSlides - 1; // Volta para o último slide
    } else if (novoIndice >= totalSlides) {
        indiceAtual = 0;               // Avança para o primeiro slide
    } else {
        indiceAtual = novoIndice;
    }
    atualizarCarrossel();
};

// 5. Eventos de clique nos botões
btnProximo.addEventListener('click', () => {
    irParaSlide(indiceAtual + 1);
});

btnAnterior.addEventListener('click', () => {
    irParaSlide(indiceAtual - 1);
});

// 6. Funções de autoplay (reprodução automática)
const iniciarAutoplay = () => {
    // Garante que não duplique intervalos
    pausarAutoplay();
    intervaloAutoplay = setInterval(() => {
        irParaSlide(indiceAtual + 1);
    }, 4000);
};

const pausarAutoplay = () => {
    clearInterval(intervaloAutoplay);
};

// Evento de clique nos indicadores
indicadores.forEach((indicador) => { 
    indicador.addEventListener('click', (evento) => {
        const indiceClicado = Number(evento.target.dataset.indice);
        irParaSlide(indiceClicado);
    });
});

// 7. Eventos de mouse e teclado para pausar/navegar
carrossel.addEventListener('mouseenter', pausarAutoplay);
carrossel.addEventListener('mouseleave', iniciarAutoplay);

document.addEventListener('keydown', (evento) => {
    if (evento.key === 'ArrowRight') {
        irParaSlide(indiceAtual + 1);
    } else if (evento.key === 'ArrowLeft') {
        irParaSlide(indiceAtual - 1);
    }
});

// 8. Suporte a gestos de toque (Touch/Swipe)
let inicioX = 0;

trilho.addEventListener('touchstart', (evento) => {
    inicioX = evento.touches[0].clientX;
    pausarAutoplay();
}, { passive: true });

trilho.addEventListener('touchend', (evento) => {
    const fimX = evento.changedTouches[0].clientX;
    const diferencaX = inicioX - fimX;
    
    // Arrastou o dedo para a esquerda (próximo slide)
    if (diferencaX > 50) {
        irParaSlide(indiceAtual + 1);
    } 
    // Arrastou o dedo para a direita (slide anterior)
    else if (diferencaX < -50) {
        irParaSlide(indiceAtual - 1);
    }   

    iniciarAutoplay();
});

// Inicia o autoplay ao carregar a página
iniciarAutoplay();