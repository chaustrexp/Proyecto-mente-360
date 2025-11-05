// Esperar a que el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    // ==========================
    // 🎬 Pantalla de Introducción
    // ==========================
    function initIntro() {
        const introScreen = document.getElementById('intro-screen');
        const body = document.body;
        
        if (!introScreen) return;
        
        // Agregar clase para evitar scroll durante la intro
        body.classList.add('intro-active');
        
        // Ocultar la intro después de 3 segundos (3000ms)
        const introDuration = 3000;
        
        setTimeout(function() {
            introScreen.classList.add('hidden');
            body.classList.remove('intro-active');
            
            // Remover del DOM después de la animación para mejor rendimiento
            setTimeout(function() {
                introScreen.style.display = 'none';
            }, 800); // Tiempo de la animación de fade out
        }, introDuration);
        
        // Permitir saltar la intro con un clic
        introScreen.addEventListener('click', function() {
            introScreen.classList.add('hidden');
            body.classList.remove('intro-active');
            setTimeout(function() {
                introScreen.style.display = 'none';
            }, 800);
        });
    }
    
    // Iniciar la intro
    initIntro();
    // Navegación entre páginas
    function showPage(pageId) {
        // Ocultar todas las páginas
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        
        // Mostrar la página seleccionada
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
        }
        
        // Actualizar navegación activa
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === pageId) {
                link.classList.add('active');
            }
        });
        
        // Cerrar menú móvil si está abierto
        const navMenu = document.getElementById('nav-menu');
        const menuToggle = document.getElementById('menu-toggle-btn');
        if (navMenu) {
            navMenu.classList.remove('show');
        }
        if (menuToggle) {
            menuToggle.classList.remove('active');
        }
        
        // Scroll suave al inicio
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
    
    // Hacer showPage global
    window.showPage = showPage;
    
    // Configurar eventos de navegación
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            if (pageId) {
                showPage(pageId);
            }
        });
    });
    
    // Menú móvil
    function toggleMenu() {
        const navMenu = document.getElementById('nav-menu');
        const menuToggle = document.getElementById('menu-toggle-btn');
        
        if (navMenu && menuToggle) {
            navMenu.classList.toggle('show');
            menuToggle.classList.toggle('active');
        }
    }
    
    // Hacer toggleMenu global
    window.toggleMenu = toggleMenu;
    
    // Función para seleccionar emoción
    function elegirEmocion(emoji, event) {
        const reflexion = document.getElementById('reflexion-emocion');
        if (!reflexion) return;
        
        const mensajes = {
            '😊': '¡Qué bien que te sientes bien! Recuerda mantener hábitos saludables y compartir momentos positivos con otros.',
            '😟': 'Es normal sentirse preocupado a veces. Considera técnicas de relajación, hablar con alguien de confianza o buscar apoyo profesional si persiste.',
            '😢': 'Tu bienestar es importante. Si te sientes triste, no estás solo. Habla con alguien de confianza o busca ayuda profesional. Hay personas que pueden ayudarte.',
            '😌': 'Es bueno que te sientas tranquilo. Mantén tus rutinas de autocuidado y continúa cuidando tu bienestar emocional.'
        };
        
        const mensaje = mensajes[emoji] || 'Gracias por compartir cómo te sientes. Recuerda que tu bienestar mental es importante.';
        reflexion.innerHTML = `<strong>Reflexión:</strong> ${mensaje}`;
        reflexion.style.fontSize = '1rem';
        reflexion.style.padding = '1rem';
        reflexion.style.background = '#f0f8ff';
        reflexion.style.borderRadius = '8px';
        reflexion.style.marginTop = '1rem';
        
        // Efecto visual en el botón seleccionado
        document.querySelectorAll('.btn-emoji').forEach(btn => {
            btn.style.transform = 'scale(1)';
            btn.style.boxShadow = '0 1px 4px rgba(0,0,0,0.06)';
        });
        
        if (event && event.target) {
            event.target.style.transform = 'scale(1.15)';
            event.target.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
        }
    }
    
    // Hacer elegirEmocion global
    window.elegirEmocion = elegirEmocion;
    
    // Función para modo lectura fácil
    function toggleLecturaFacil() {
        document.body.classList.toggle('lectura-facil');
        const btn = document.getElementById('btn-lectura-facil');
        if (btn) {
            btn.textContent = document.body.classList.contains('lectura-facil') 
                ? 'Lectura normal' 
                : 'Lectura fácil';
        }
    }
    
    // Hacer toggleLecturaFacil global
    window.toggleLecturaFacil = toggleLecturaFacil;
    
    // Cerrar menú móvil al hacer clic fuera
    document.addEventListener('click', function(e) {
        const navMenu = document.getElementById('nav-menu');
        const menuToggle = document.getElementById('menu-toggle-btn');
        if (navMenu && menuToggle && 
            !navMenu.contains(e.target) && 
            !menuToggle.contains(e.target) &&
            navMenu.classList.contains('show')) {
            navMenu.classList.remove('show');
            menuToggle.classList.remove('active');
        }
    });
    
    // Mejorar accesibilidad: cerrar menú con ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const navMenu = document.getElementById('nav-menu');
            const menuToggle = document.getElementById('menu-toggle-btn');
            if (navMenu && navMenu.classList.contains('show')) {
                navMenu.classList.remove('show');
                if (menuToggle) {
                    menuToggle.classList.remove('active');
                }
            }
        }
    });
});

// Añadir estilo para modo lectura fácil
const estiloLecturaFacil = document.createElement('style');
estiloLecturaFacil.textContent = `
    .lectura-facil {
        font-size: 1.2rem !important;
        line-height: 1.8 !important;
    }
    .lectura-facil h1, .lectura-facil h2, .lectura-facil h3 {
        font-weight: bold !important;
    }
    .lectura-facil p, .lectura-facil li {
        font-size: 1.2rem !important;
        line-height: 1.8 !important;
    }
`;
document.head.appendChild(estiloLecturaFacil);
   