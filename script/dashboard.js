

// Cerrar Sesión con confirmación
document.getElementById("logoutButton").addEventListener("click", () => {
  const confirmation = confirm("¿Estás seguro de que quieres cerrar sesión?");
  if (confirmation) {
    window.location.href = "index.html";
  }
});

// Navegación entre secciones
const links = document.querySelectorAll(".sidebar nav ul li a");
const sections = document.querySelectorAll(".content-section");

links.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href").substring(1);

    // Oculta todas las secciones
    sections.forEach((section) => {
      section.classList.remove("active");
    });

    // Muestra la sección seleccionada
    document.getElementById(targetId).classList.add("active");

    // Marca el enlace como activo
    links.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
  });
});

// Mostrar/Ocultar Sidebar
const sidebarToggle = document.getElementById("sidebarToggle");
const sidebar = document.querySelector(".sidebar");

sidebarToggle.addEventListener("click", () => {
  sidebar.classList.toggle("active");
});

window.addEventListener("load", () => {
  // Recuperar la fecha de aniversario desde el localStorage
  const anniversaryDate = localStorage.getItem("anniversaryDate");

  if (anniversaryDate) {
    const anniversary = new Date(anniversaryDate);
    const today = new Date();

    // Calcular la diferencia en años, meses y días
    let years = today.getFullYear() - anniversary.getFullYear();
    let months = today.getMonth() - anniversary.getMonth();
    let days = today.getDate() - anniversary.getDate();

    // Si el mes actual es anterior al mes de aniversario, restamos 1 año
    if (months < 0) {
      years--;
      months += 12; // Ajustamos los meses a 12 si restamos un año
    }

    // Si el día actual es anterior al día de aniversario, restamos 1 mes
    if (days < 0) {
      months--;
      // Ajustamos los días al último día del mes anterior
      const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += lastMonth.getDate();
    }

    // Función para manejar singular o plural
    const yearText = years === 1 ? "año" : "años";
    const monthText = months === 1 ? "mes" : "meses";
    const dayText = days === 1 ? "día" : "días";

    // Mostrar el número de años, meses y días en el dashboard
    document.getElementById(
      "daysCount"
    ).innerText = `Ya han pasado ${years} ${yearText}, ${months} ${monthText} y ${days} ${dayText}, desde que comenzó nuestra historia de amor. Me alegra mucho estar aún a tu lado y disfrutar cada momento, eres la persona que amaré de por vida. ¡Te Amoo❤️!`;
  }
});

particlesJS("particles-js", {
  particles: {
    number: {
      value: 50, // Número de partículas (corazones)
      density: {
        enable: true,
        value_area: 800,
      },
    },
    shape: {
      type: "image",
      image: {
        src: "https://img.icons8.com/?size=100&id=12306&format=png&color=000000", // Aquí puedes usar cualquier imagen de corazón
        width: 2,
        height: 2,
      },
    },
    move: {
      enable: true,
      speed: 1, // Velocidad de caída
      direction: "top", // Dirección hacia abajo
      random: true,
      straight: false,
      out_mode: "out",
    },
  },
  interactivity: {
    events: {
      onhover: {
        enable: false,
      },
      onclick: {
        enable: false,
      },
    },
  },
  retina_detect: true,
});

const mensajes = [
    "Eres mi razón de sonreír cada día. 💖",
    "Contigo, cada momento es especial. 🌟",
    "Tu amor es mi mayor tesoro. 🏆",
    "Eres mi hoy, mi mañana y mi siempre. 🌹",
    "Gracias por hacerme tan feliz. 😊",
    "Eres la mejor parte de mi día. ☀️",
    "Mi corazón late por ti. 💓",
    "Te amo hasta el inifinito y mas alla💓",
    "Eres unica y detergente💕",
    "Ninguna como tu jamas💞",
    "El universo te tiene envida por que mi amor por ti es mas grande que el💗",
    "Eres el sueño que nunca quiero dejar de soñar",
    "mi lugar favorito en el mundo es a tu lado",
    "cada latido de mi corazon lleva tu nombre",
    "si amarte es un error,no quiero tener la razon jamas",
    "eres la melodia mas hermosa en la banda sonora de mi vida",
    "eres el mejor regalo que la vida me ha dado",
    "cada dia contigo es una nueva oportunidad de ser feliz",
    "eres mi razon de ser, mi inspiracion y mi felicidad",
    "mi amor por ti es inifinito como el cielo y las estrellas",
    "no importa donde estemos siempre estaras en mi corazon",
    "contigo entendi lo que significa amar de verdad",
    "eres la mejor desicion que he tomado en mi vida",
    "eres mi paz en los dias de tormenta",
    "nuestro amor es el mejor cuento de hadas hecho realidad",
    "eres mi persona favorita en el mundo",
    "no necestio nada mas que a ti",
    "a tu lado,todo es perfecto",
    "solo tu tienes la llave de mi corazon",
    "te amo mas de lo que las palabras pueden decir",
    "eres tan hermosa que hasta las flores te tienen envidia",
    "si amarte fuera un delito, ya estaria en cadena perpetua",
    "me declaro adicto a tu amor",
    "en el jardon de mi vida tu eres la flor mas hermosa",
    "mi amor por ti es como el mar, imenso profundo e infinito",
    "eres la luz que ilumina mis dias y la luna que guia mis noches",
    "en cada estrella del cielo veo reflejado tu amor",
    "Eres mi mejor sueño hecho realidad",
    "Tu sonrisa ilumina mi vida",
    "Por ti, el mundo tiene más colores",
    "Eres lo más hermoso que me ha pasado",
    "Mi corazón late más fuerte por ti",
    "Eres mi sol incluso en días grises",
    "Mi vida está completa contigo",
    "Gracias por ser tú, tan perfecta",
    "Te amo más de lo que las palabras pueden decir",
    "Cada día contigo es un regalo",
    "Mi mundo es más brillante contigo en él",
    "Eres mi refugio favorito",
    "Te amo por quien eres y por quien soy contigo",
    "Tu amor es mi mayor bendición",
    "Estás en cada pensamiento hermoso que tengo",
    "No necesito nada más porque te tengo a ti",
    "Tú eres el porqué de mi felicidad diaria",
    "Tu amor hace que todo valga la pena",
    "Gracias por llenar mi vida de amor y risas",
    "Eres mi todo, hoy y siempre",
    "En tu abrazo encuentro mi hogar",
    "Eres la chispa que enciende mi alegría",
    "Eres la inspiración detrás de mis sueños",
    "Mi amor por ti no tiene límites",
    "No hay nadie como tú en este mundo",
    "Tu felicidad es mi mayor prioridad",
    "Por ti, soy la mejor versión de mí",
    "No necesito sueños cuando vivo mi realidad contigo",
    "No sé qué hice para merecerte, pero siempre te voy a cuidar",
    "Cada latido de mi corazón grita cuánto te amo",
    "Eres la poesía que nunca dejaré de leer.",
];

const mensajeTexto = document.getElementById("mensaje-texto");
const nuevoMensajeBtn = document.getElementById("nuevo-mensaje-btn");

function mostrarMensajeAleatorio() {
    const mensajeAleatorio = mensajes[Math.floor(Math.random() * mensajes.length)];
    mensajeTexto.textContent = mensajeAleatorio;
}

// Mostrar un mensaje aleatorio al cargar la página
mostrarMensajeAleatorio();

// Cambiar mensaje al hacer clic en el botón
nuevoMensajeBtn.addEventListener("click", mostrarMensajeAleatorio);


document.addEventListener('DOMContentLoaded', function() {
    const audioPlayer = document.getElementById('audio-player');
    const playlistItems = document.querySelectorAll('.playlist ul li');

    playlistItems.forEach(item => {
        item.addEventListener('click', function() {
            const src = this.getAttribute('data-src');
            audioPlayer.src = src;
            audioPlayer.play();
        });
    });
});



function redirigir () {
  window.open("sopresa/sorpresa.html", "_blank");
}