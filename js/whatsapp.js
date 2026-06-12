document.addEventListener('DOMContentLoaded', () => {
    // 1. Inyectar HTML del Botón de WhatsApp
    // Número: +34644984682
    const whatsappHTML = `
    <div id="whatsapp-widget" class="whatsapp-widget tooltip-ticods tooltip-left" data-tooltip="¿Hablamos por WhatsApp?" aria-label="Contacto WhatsApp">
        <a href="https://wa.me/34644984682?text=%C2%A1Hola%20TicODS!%20%F0%9F%8C%8D%20He%20estado%20leyendo%20vuestros%20relatos%20de%20impacto%20y%20me%20encantar%C3%ADa%20saber%20m%C3%A1s%20sobre%20c%C3%B3mo%20la%20tecnolog%C3%ADa%20impulsa%20un%20futuro%20circular.%20%C2%BFCharlamos%3F%20%E2%99%BB%EF%B8%8F" target="_blank" rel="noopener noreferrer" class="whatsapp-toggle" aria-label="Contactar por WhatsApp">
            <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.445 0 .081 5.363.079 11.969c0 2.112.551 4.171 1.597 6.012L0 24l6.149-1.613c1.783.971 3.791 1.484 5.837 1.485h.005c6.604 0 11.967-5.363 11.97-11.97 0-3.202-1.244-6.212-3.503-8.471z"/>
            </svg>
        </a>
    </div>
    `;
    document.body.insertAdjacentHTML('beforeend', whatsappHTML);
});
