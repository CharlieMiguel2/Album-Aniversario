

// Validación del formulario de inicio de sesión
document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const anniversaryDate = document.getElementById("anniversaryDate").value;
    // Modifica aquí la fecha de tu aniversario - AAAA-MM-DD
    if (anniversaryDate === "2025-01-15") {
        // Guardar la fecha de aniversario en localStorage
        localStorage.setItem("anniversaryDate", anniversaryDate);
        window.location.href = "dashboard.html"; // Redirige al dashboard
    } else {
        document.getElementById("errorMessage").classList.remove("hidden");
    }
});

// Animación de los corazones flotantes
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    
    // Posicionamos el corazón de forma aleatoria en la parte superior
    heart.style.left = `${Math.random() * 100}vw`;  // Aleatorio en el eje X
    heart.style.animationDuration = `${Math.random() * 5 + 3}s`;  // Duración aleatoria de la animación

    document.body.appendChild(heart);

    // Eliminamos el corazón después de que se haya animado
    setTimeout(() => {
        heart.remove();
    }, 5000);
}

// Crear corazones de forma continua
setInterval(createHeart, 200);

document.addEventListener('DOMContentLoaded', function () {
    // Verifica si Driver.js está cargado
    if (typeof window.driver === 'undefined' || typeof window.driver.js === 'undefined') {
        console.error('Driver.js no está cargado. Verifica la red o el CDN.');
        return;
    }

    console.log('Driver.js está listo para usarse.');

})

