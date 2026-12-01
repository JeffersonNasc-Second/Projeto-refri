let list = document.querySelectorAll('.item');
let next = document.getElementById('next');
let prev = document.getElementById('prev');

let cont = list.length;
let active = 0;

// arrow function

next.onclick = () => {
    let activeOld = document.querySelector('.active');
    activeOld.classList.remove('active');
    if (active >= cont - 1) {
        active = 0;
    } else {
        active++;
    }
    list[active].classList.add('active');
}

prev.onclick = () => {
    let activeOld = document.querySelector('.active');
    activeOld.classList.remove('active');
    if (active <= 0) { 
        active = cont - 1;
    } else {
        active--;
    }
    list[active].classList.add('active');
}

