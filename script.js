let list = document.querySelectorAll('.item');
let next = document.getElementById('next');
let prev = document.getElementById('prev');

const indicadores = document.querySelectorAll('.rodape-indicadores button');

let cont = list.length;
let active = 0;

// arrow function

function atualizarSabor() {
    list.forEach(item => {
        item.classList.remove('active');
    });

    indicadores.forEach(indicador => {
        indicador.classList.remove('ativo');
    });

    list[active].classList.add('active');
    indicadores[active].classList.add('ativo');

    indicadores.forEach((indicador, index) => {
        indicador.setAttribute('aria-pressed', index === active);
    });
}

next.onclick = () => { // Modifica a pagina para o botão  next
    if (active >= cont - 1) {
        active = 0;
    } else {
        active++;
    }
    atualizarSabor();
};

prev.onclick = () => { // Modifica a pagina para o botao prev
    if (active <= 0) { 
        active = cont - 1;
    } else {
        active--;
    }
    atualizarSabor();
};

// Navegação pelos indicadores
indicadores.forEach((indicador, index) => {
    indicador.addEventListener('click', () => {
        active = index;
        atualizarSabor();
    });
});

// Determina o tempo de espera da animação

const links = document. querySelectorAll('.menu a');

links.forEach(link => {
    link.addEventListener('click', () => {
        link.classList.add('animando');
    });

    link.addEventListener('animationend', () => {
        link.classList.remove('animando');
    });
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') {
        next.click();
    }

    if (event.key === 'ArrowLeft') {
        prev.click();
    }
});

const areaSwipe = document.querySelectorAll('main');

let inicioX = 0;
let fimX = 0;

areaSwipe.addEventListener('touchstart', (event) => {
    inicioX = event.touches[0].clientX;
});

areaSwipe.addEventListener('touchend', (event) => {
    fimX = event.changedTouches[0].clientX;

    let distancia = fimX - inicioX;

    if (distancia > 60) {
        prev.click();
    }

    if (distancia < -60) {
        next.click();
    }
});

