document.addEventListener('DOMContentLoaded', function() {
    // Generar estrellas
    const universo = document.getElementById('universo');
    const starCount = window.innerWidth < 768 ? 200 : 400;
    
    for (let i = 0; i < starCount; i++) {
        const estrella = document.createElement('div');
        estrella.className = 'estrella';
        estrella.style.left = `${Math.random() * 100}%`;
        estrella.style.top = `${Math.random() * 100}%`;
        estrella.style.animationDelay = `${Math.random() * 3}s`;
        universo.appendChild(estrella);
    }

    // Elementos del DOM
    const planeta1 = document.getElementById('planeta1');
    const planeta2 = document.getElementById('planeta2');
    const anillos = document.getElementById('anillos');
    const btnEspacial = document.getElementById('btnEspacial');
    const imagenFinal = document.getElementById('imagenFinal');

    // Animación inicial: planeta1 (Saturno) entra desde la izquierda
    setTimeout(() => {
        planeta1.style.animation = 'entrar-desde-izquierda 1.5s forwards, rotar 20s linear infinite';
        anillos.style.animation = 'entrar-desde-izquierda 1.5s forwards, rotar-inverso 25s linear infinite';

        // Mostrar botón después de 2 segundos
        setTimeout(() => {
            btnEspacial.style.opacity = '1';
        }, 2000);
    }, 500);

    // Evento del botón: COLISIÓN
    btnEspacial.addEventListener('click', () => {
        btnEspacial.style.display = 'none';
        
        // Mostrar planeta2 (Júpiter) desde la esquina superior derecha
        planeta2.style.display = 'block';
        planeta2.style.animation = 'entrar-desde-derecha 1s forwards, rotar 20s linear infinite';

        // Simular choque después de 1 segundo
        setTimeout(() => {
            // 1. Destello de luz
            const destello = document.createElement('div');
            destello.className = 'destello';
            universo.appendChild(destello);

            // 2. Ocultar Saturno y sus anillos con explosión
            planeta1.style.animation = 'explosion 0.8s forwards, rebote 0.5s 0.8s';
            anillos.style.animation = 'explosion 0.8s forwards';
            planeta2.style.animation = 'rotar 20s linear infinite, rebote 0.5s 0.8s';

            // 3. Crear fragmentos de planeta destruido
            const fragmentCount = window.innerWidth < 768 ? 10 : 20;
            for (let i = 0; i < fragmentCount; i++) {
                const fragmento = document.createElement('div');
                fragmento.className = 'fragmento';
                fragmento.style.left = `${planeta1.offsetLeft + planeta1.offsetWidth / 2}px`;
                fragmento.style.top = `${planeta1.offsetTop + planeta1.offsetHeight / 2}px`;
                
                // Ajustar distancia de fragmentos según el tamaño de pantalla
                const maxDistance = window.innerWidth < 768 ? 200 : 300;
                fragmento.style.setProperty('--tx', `${Math.random() * maxDistance * 2 - maxDistance}px`);
                fragmento.style.setProperty('--ty', `${Math.random() * maxDistance * 2 - maxDistance}px`);
                fragmento.style.animationDelay = `${i * 0.05}s`;
                universo.appendChild(fragmento);
            }

            // 4. Mostrar imagen final y corazones
            setTimeout(() => {
                imagenFinal.style.display = 'block';
                const heartCount = window.innerWidth < 768 ? 50 : 100;
                for (let i = 0; i < heartCount; i++) {
                    setTimeout(() => {
                        const corazon = document.createElement('div');
                        corazon.className = 'corazon';
                        corazon.innerHTML = '💗';
                        corazon.style.left = `${Math.random() * 100}%`;
                        corazon.style.top = `${Math.random() * 100 + 100}%`;
                        corazon.style.animationDuration = `${Math.random() * 4 + 3}s`;
                        universo.appendChild(corazon);
                    }, i * 150);
                }
            }, 1500);
        }, 1000);
    });

    // Redimensionamiento de pantalla
    window.addEventListener('resize', function() {
        // Ajustar posición de planetas al cambiar tamaño de pantalla
        if (planeta1.style.animation.includes('entrar-desde-izquierda')) {
            planeta1.style.animation = 'none';
            anillos.style.animation = 'none';
            setTimeout(() => {
                planeta1.style.animation = 'entrar-desde-izquierda 1.5s forwards, rotar 20s linear infinite';
                anillos.style.animation = 'entrar-desde-izquierda 1.5s forwards, rotar-inverso 25s linear infinite';
            }, 10);
        }
    });
});