document.addEventListener("DOMContentLoaded", () => {
    const ctaBtn = document.getElementById("ctaBtn");
    const surpriseBtn = document.getElementById("surpriseBtn");
    const loveMessage = document.getElementById("loveMessage");
    const themeToggle = document.getElementById("themeToggle");
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const caption = document.getElementById("caption");
    const closeBtn = document.querySelector(".close");

    // Menú hamburguesa en móvil
    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    // Scroll suave
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            targetSection.scrollIntoView({ behavior: "smooth" });
            navLinks.classList.remove("active");
        });
    });

    // Botón hero: scroll hacia historia
    ctaBtn.addEventListener("click", () => {
        document.getElementById("historia").scrollIntoView({ behavior: "smooth" });
    });

    // Frases románticas
    const mensajes = [
        "Mi niña preciosa, eres mi vida entera 💕",
        "Cada día contigo es un regalo que atesoro 🌹",
        "Eres la razón de mi sonrisa y mi paz ✨",
        "Mi corazón late solo por ti, mi amor 💖",
        "Eres mi sueño hecho realidad, mi princesa 👑",
        "Te amo más que ayer y menos que mañana 💌",
        "Eres mi estrella que ilumina la noche 🌙",
        "Mi vida es más hermosa porque tú estás en ella 🌸",
        "Eres mi destino, mi hogar y mi alegría ❤️",
        "Contigo quiero escribir eternidad 💞",
        "Tu voz es mi melodía favorita 🎶",
        "Tus abrazos son mi refugio seguro 🤗",
        "Eres la poesía que da sentido a mi vida 📖"
    ];

    // Control del intervalo para evitar frases mezcladas
    let typingInterval;

    // Botón sorpresa con efecto máquina de escribir
    surpriseBtn.addEventListener("click", () => {
        if (typingInterval) clearInterval(typingInterval);

        const randomMsg = mensajes[Math.floor(Math.random() * mensajes.length)];
        loveMessage.textContent = "";
        let i = 0;

        typingInterval = setInterval(() => {
            loveMessage.textContent += randomMsg[i];
            i++;
            if (i >= randomMsg.length) {
                clearInterval(typingInterval);
                typingInterval = null;
            }
        }, 60);
    });

    // Modo oscuro
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
    });

    // Lightbox para galería
    document.querySelectorAll(".photo").forEach(photo => {
        photo.addEventListener("click", () => {
            lightbox.style.display = "block";
            lightboxImg.src = photo.src;
            caption.textContent = photo.alt;
        });
    });

    closeBtn.addEventListener("click", () => {
        lightbox.style.display = "none";
    });

    // Cerrar al hacer clic fuera de la imagen
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) {
            lightbox.style.display = "none";
        }
    });

    // Cerrar con tecla ESC
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            lightbox.style.display = "none";
        }
    });

    // Corazones y estrellas cayendo
    function crearElementoFlotante() {
        const simbolos = ["❤️", "✨"];
        const elemento = document.createElement("span");
        elemento.innerHTML = simbolos[Math.floor(Math.random() * simbolos.length)];
        elemento.classList.add("corazon"); // usamos misma clase para animación
        elemento.style.left = Math.random() * window.innerWidth + "px";
        elemento.style.fontSize = Math.random() * 20 + 20 + "px";
        document.body.appendChild(elemento);

        setTimeout(() => {
            elemento.remove();
        }, 5000);
    }

    // Al cargar la página, que caigan corazones y estrellas
    setInterval(crearElementoFlotante, 600);
});

// Corazones y estrellas cayendo
function crearElementoFlotante() {
    const simbolos = ["❤️", "✨"];
    const elemento = document.createElement("span");
    elemento.innerHTML = simbolos[Math.floor(Math.random() * simbolos.length)];
    elemento.classList.add("flotante");
    elemento.style.left = Math.random() * window.innerWidth + "px";
    elemento.style.fontSize = Math.random() * 20 + 20 + "px";
    document.body.appendChild(elemento);

    setTimeout(() => {
        elemento.remove();
    }, 6000);
}

// Generar varios a la vez
function lluviaDeElementos() {
    for (let i = 0; i < 3; i++) { // cambia el número para más o menos cantidad
        crearElementoFlotante();
    }
}

// Al cargar la página, que caigan corazones y estrellas más seguido
setInterval(lluviaDeElementos, 300); // menor tiempo = más elementos