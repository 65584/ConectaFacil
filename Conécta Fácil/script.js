// Función para leer texto en voz alta
function leerTexto(texto) {
    const speech = new SpeechSynthesisUtterance(texto);
    speech.lang = 'es-MX';
    speech.rate = 1;
    speech.pitch = 1;
    speechSynthesis.speak(speech);
}

// Función para dictado por voz y apertura automática de opciones
function iniciarDictado() {
    if (!('webkitSpeechRecognition' in window)) {
        leerTexto("Tu navegador no soporta el reconocimiento de voz");
        return;
    }

    const reconocimiento = new webkitSpeechRecognition();
    reconocimiento.lang = 'es-MX';
    reconocimiento.start();

    reconocimiento.onresult = (evento) => {
        const texto = evento.results[0][0].transcript.toLowerCase().trim();
        leerTexto(`Escuché: ${texto}`);

        // Detectar comandos para módulos principales
        if (["finanzas", "trámites", "tramites", "redes", "salud", "voz"].includes(texto)) {
            abrirModulo(texto);
            return;
        }

        // Detectar comandos para apps de finanzas
        if (["bbva", "mercado pago", "mercado", "appcdmx", "cdmx", "bitso", "afore móvil", "afore"].includes(texto)) {
            abrirAppFinanzas(texto);
            return;
        }

        // Detectar comandos para apps de trámites
        if (["imss", "sat", "infonavit", "vehicular", "ine"].includes(texto)) {
            abrirAppTramites(texto);
            return;
        }

        // Detectar comandos para apps de salud
        if (["apple watch", "samsung galaxy watch", "garmin", "teladoc health", "fitbit"].includes(texto)) {
            abrirAppSalud(texto);
            return;
        }

        leerTexto("No se reconoció un comando válido");
    };

    reconocimiento.onerror = () => {
        leerTexto("No se pudo realizar el dictado");
    };
}

// Función para abrir módulos principales
function abrirModulo(nombre) {
    const key = String(nombre).toLowerCase().trim();
    let archivo = "";
    switch (key) {
        case "finanzas": archivo = "finanzas.html"; break;
        case "trámites":
        case "tramites": archivo = "tramites.html"; break;
        case "redes": archivo = "redes.html"; break;
        case "salud": archivo = "salud.html"; break;
        case "voz": archivo = "voz.html"; break;
    }
    if (archivo) {
        leerTexto(`Abriendo módulo de ${nombre}`);
        setTimeout(() => {
            window.location.href = archivo;
        }, 700);
    } else {
        leerTexto("Módulo no encontrado");
    }
}

// Función para abrir apps dentro de Finanzas
function abrirAppFinanzas(nombre) {
    const key = String(nombre).toLowerCase().trim();
    let archivo = "";
    switch (key) {
        case "bbva": archivo = "bbva.html"; break;
        case "mercado pago":
        case "mercado": archivo = "mercadopago.html"; break;
        case "cdmx":
        case "appcdmx": archivo = "appcdmx.html"; break;
        case "bitso": archivo = "bitso.html"; break;
        case "afore móvil":
        case "afore": archivo = "aforemovil.html"; break;
    }
    if (archivo) {
        leerTexto(`Abriendo módulo de ${nombre}`);
        setTimeout(() => {
            window.location.href = archivo;
        }, 700);
    } else {
        leerTexto("Aplicación no encontrada");
    }
}

// Función para abrir apps dentro de Trámites
function abrirAppTramites(nombre) {
    const key = String(nombre).toLowerCase().trim();
    let archivo = "";
    switch (key) {
        case "imss": archivo = "imss.html"; break;
        case "sat": archivo = "sat.html"; break;
        case "infonavit": archivo = "infonavit.html"; break;
        case "vehicular": archivo = "vehicular.html"; break;
        case "ine": archivo = "ine.html"; break;
    }
    if (archivo) {
        leerTexto(`Abriendo módulo de ${nombre}`);
        setTimeout(() => {
            window.location.href = archivo;
        }, 700);
    } else {
        leerTexto("Trámite no encontrado");
    }
}

// Función para abrir apps dentro de Salud
function abrirAppSalud(nombre) {
    const key = String(nombre).toLowerCase().trim();
    let archivo = "";
    switch (key) {
        case "apple watch": archivo = "apple_watch.html"; break;
        case "samsung galaxy watch": archivo = "samsung_galaxy_watch.html"; break;
        case "garmin": archivo = "garmin.html"; break;
        case "teladoc health": archivo = "teladoc_health.html"; break;
        case "fitbit": archivo = "fitbit.html"; break;
    }
    if (archivo) {
        leerTexto(`Abriendo módulo de ${nombre}`);
        setTimeout(() => {
            window.location.href = archivo;
        }, 700);
    } else {
        leerTexto("Aplicación no encontrada");
    }
}

/* =========================
   ENLACES CON AUDIO POR PÁGINA
   (evita mezclar módulos)
   ========================= */
document.addEventListener("DOMContentLoaded", () => {
    const titulo = (document.title || "").toLowerCase();
    const h1 = (document.querySelector("h1")?.textContent || "").toLowerCase();

    // Helper: agrega handler que habla y solo navega si NO hay onclick inline
    function vincularBoton(selector, archivo, nombre) {
        const el = document.querySelector(selector);
        if (!el) return;
        el.addEventListener("click", (ev) => {
            leerTexto(`Abriendo módulo de ${nombre}`);
            // si el botón NO tiene onclick inline, navegamos nosotros con retardo
            const tieneOnclickInline = !!el.getAttribute("onclick");
            if (!tieneOnclickInline && archivo) {
                ev.preventDefault?.();
                setTimeout(() => { window.location.href = archivo; }, 700);
            }
        });
    }

    // --------- MÓDULO TRÁMITES ---------
    if (titulo.includes("trámite") || h1.includes("módulo trámites")) {
        vincularBoton(".btn:nth-of-type(1)", "imss.html", "IMSS");
        vincularBoton(".btn:nth-of-type(2)", "sat.html", "SAT");
        vincularBoton(".btn:nth-of-type(3)", "infonavit.html", "Infonavit");
        vincularBoton(".btn:nth-of-type(4)", "vehicular.html", "Trámites Vehiculares");
        vincularBoton(".btn:nth-of-type(5)", "ine.html", "Citas INE");
    }

    // --------- MÓDULO FINANZAS ---------
    if (titulo.includes("finanzas") || h1.includes("módulo finanzas")) {
        vincularBoton(".btn:nth-of-type(1)", "bbva.html", "Bancomer");
        vincularBoton(".btn:nth-of-type(2)", "mercadopago.html", "Mercado Pago");
        vincularBoton(".btn:nth-of-type(3)", "appcdmx.html", "App MORELOS");
        vincularBoton(".btn:nth-of-type(4)", "bitso.html", "Bitso");
        vincularBoton(".btn:nth-of-type(5)", "aforemovil.html", "Afore Móvil");
    }

    // --------- MÓDULO SALUD ---------
    if (titulo.includes("salud") || h1.includes("salud y bienestar")) {
        vincularBoton(".btn:nth-of-type(1)", "apple_watch.html", "Apple Watch");
        vincularBoton(".btn:nth-of-type(2)", "samsung_galaxy_watch.html", "Samsung Galaxy Watch");
        vincularBoton(".btn:nth-of-type(3)", "garmin.html", "Garmin");
        vincularBoton(".btn:nth-of-type(4)", "teladoc_health.html", "Teladoc Jealth");
        vincularBoton(".btn:nth-of-type(5)", "fitbit.html", "Fitbit");
    }

    // --------- MÓDULO REDES ---------
    if (titulo.includes("redes") || h1.includes("módulo redes sociales")) {
        vincularBoton(".btn:nth-of-type(1)", "facebook.html", "Facebook");
        vincularBoton(".btn:nth-of-type(2)", "instagram.html", "Instagram");
        vincularBoton(".btn:nth-of-type(3)", "tiktok.html", "TikTok");
        vincularBoton(".btn:nth-of-type(4)", "telegram.html", "Telegram");
        vincularBoton(".btn:nth-of-type(5)", "twitter.html", "Equis");
    }
});
