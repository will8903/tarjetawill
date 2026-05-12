function toggleContact() {
    const info = document.getElementById('contact-info');
    const btn = document.querySelector('.btn-contact');
    
    if (info.classList.contains('hidden')) {
        info.classList.remove('hidden');
        btn.textContent = 'Cerrar';
    } else {
        info.classList.add('hidden');
        btn.textContent = 'Contactar';
    }
}

// Efecto de inclinación simple (Tilt) al mover el ratón
const card = document.getElementById('profile-card');

card.addEventListener('mousemove', (e) => {
    let xAxis = (window.innerWidth / 2 - e.pageX) / 25;
    let yAxis = (window.innerHeight / 2 - e.pageY) / 25;
    card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});

card.addEventListener('mouseleave', () => {
    card.style.transform = `rotateY(0deg) rotateX(0deg)`;
});