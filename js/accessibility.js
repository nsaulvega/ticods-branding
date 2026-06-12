document.addEventListener('DOMContentLoaded', () => {
    // 1. Inyectar HTML del Widget
    const widgetHTML = `
    <div id="a11y-widget" class="a11y-widget tooltip-ticods tooltip-right" data-tooltip="Opciones de Accesibilidad" aria-label="Menú de accesibilidad">
        <button id="a11y-toggle" class="a11y-toggle" aria-expanded="false" aria-controls="a11y-panel" aria-label="Abrir panel de accesibilidad">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="4" r="2"></circle>
                <path d="M12 6v8"></path>
                <path d="M8 20l4-6 4 6"></path>
                <path d="M5 10h14"></path>
            </svg>
        </button>
        <div id="a11y-panel" class="a11y-panel" role="dialog" aria-modal="true" aria-label="Opciones de accesibilidad">
            <div class="a11y-header">
                <h3>Accesibilidad</h3>
                <button id="a11y-close" class="a11y-close" aria-label="Cerrar panel de accesibilidad">&times;</button>
            </div>
            <div class="a11y-body">
                <button class="a11y-btn" data-action="text-increase" aria-label="Aumentar tamaño de texto">A+ Aumentar Texto</button>
                <button class="a11y-btn" data-action="text-decrease" aria-label="Reducir tamaño de texto">A- Reducir Texto</button>
                <button class="a11y-btn" data-action="high-contrast" aria-pressed="false">Alto Contraste</button>
                <button class="a11y-btn" data-action="highlight-links" aria-pressed="false">Resaltar Enlaces</button>
                <button class="a11y-btn" data-action="dyslexia" aria-pressed="false">Fuente Dislexia</button>
                <button class="a11y-btn" data-action="pause-animations" aria-pressed="false">Pausar Animaciones</button>
                <button class="a11y-btn a11y-reset" data-action="reset">Restablecer Todo</button>
            </div>
        </div>
    </div>
    `;
    document.body.insertAdjacentHTML('beforeend', widgetHTML);

    // 2. Referencias a elementos
    const toggleBtn = document.getElementById('a11y-toggle');
    const closeBtn = document.getElementById('a11y-close');
    const panel = document.getElementById('a11y-panel');
    const buttons = document.querySelectorAll('.a11y-btn');
    const html = document.documentElement;

    // Estado inicial desde localStorage
    let prefs = JSON.parse(localStorage.getItem('ticods-a11y')) || {
        fontSize: 100,
        highContrast: false,
        highlightLinks: false,
        dyslexia: false,
        pauseAnimations: false
    };

    // 3. Aplicar Preferencias
    const applyPrefs = () => {
        // Tamaño de fuente global
        html.style.fontSize = `${prefs.fontSize}%`;
        
        // Clases CSS al body
        document.body.classList.toggle('a11y-high-contrast', prefs.highContrast);
        document.body.classList.toggle('a11y-highlight-links', prefs.highlightLinks);
        document.body.classList.toggle('a11y-dyslexia', prefs.dyslexia);
        document.body.classList.toggle('a11y-pause-animations', prefs.pauseAnimations);

        // Actualizar estado visual y semántico (aria-pressed) de los botones
        buttons.forEach(btn => {
            const action = btn.getAttribute('data-action');
            if(action === 'high-contrast') {
                btn.classList.toggle('active-pref', prefs.highContrast);
                btn.setAttribute('aria-pressed', prefs.highContrast);
            }
            if(action === 'highlight-links') {
                btn.classList.toggle('active-pref', prefs.highlightLinks);
                btn.setAttribute('aria-pressed', prefs.highlightLinks);
            }
            if(action === 'dyslexia') {
                btn.classList.toggle('active-pref', prefs.dyslexia);
                btn.setAttribute('aria-pressed', prefs.dyslexia);
            }
            if(action === 'pause-animations') {
                btn.classList.toggle('active-pref', prefs.pauseAnimations);
                btn.setAttribute('aria-pressed', prefs.pauseAnimations);
            }
        });

        localStorage.setItem('ticods-a11y', JSON.stringify(prefs));
    };

    // Aplicar al cargar
    applyPrefs();

    // 4. Lógica de apertura/cierre del panel
    const togglePanel = () => {
        const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
        toggleBtn.setAttribute('aria-expanded', !isExpanded);
        panel.classList.toggle('active');
        if (!isExpanded) {
            panel.focus(); // Mover foco al panel si se abre
        } else {
            toggleBtn.focus(); // Retornar foco al botón al cerrar
        }
    };

    toggleBtn.addEventListener('click', togglePanel);
    closeBtn.addEventListener('click', togglePanel);

    // 5. Lógica de acciones de botones
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.getAttribute('data-action');
            switch (action) {
                case 'text-increase':
                    if (prefs.fontSize < 150) prefs.fontSize += 10;
                    break;
                case 'text-decrease':
                    if (prefs.fontSize > 80) prefs.fontSize -= 10;
                    break;
                case 'high-contrast':
                    prefs.highContrast = !prefs.highContrast;
                    break;
                case 'highlight-links':
                    prefs.highlightLinks = !prefs.highlightLinks;
                    break;
                case 'dyslexia':
                    prefs.dyslexia = !prefs.dyslexia;
                    break;
                case 'pause-animations':
                    prefs.pauseAnimations = !prefs.pauseAnimations;
                    break;
                case 'reset':
                    prefs = { fontSize: 100, highContrast: false, highlightLinks: false, dyslexia: false, pauseAnimations: false };
                    break;
            }
            applyPrefs();
        });
    });
});
