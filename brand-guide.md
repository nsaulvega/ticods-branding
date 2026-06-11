# 📔 Manual de Identidad Visual: TicODS
> Versión 1.1 - Sistema de Diseño Unificado

Este documento define la normativa visual de **TicODS**. Su objetivo es garantizar que cualquier proyecto futuro (como `ticods.com`) mantenga la misma esencia, profesionalidad y coherencia visual.

---

## 🎨 Paleta de Colores
Los colores han sido extraídos de los activos `logo_ticods.png` y `TicODS.png`.

### Colores de Marca
| Muestra | Nombre | Hex | Propósito |
| :--- | :--- | :--- | :--- |
| ![#1E2B3E](https://via.placeholder.com/15/1E2B3E?text=+) | **Azul Deep** | `#1E2B3E` | Color institucional principal. Transmite confianza y tecnología. |
| ![#22C55E](https://via.placeholder.com/15/22C55E?text=+) | **Verde Vibrant** | `#22C55E` | Color de acción y éxito. Usado en la 'O' del logo. |
| ![#00B140](https://via.placeholder.com/15/00B140?text=+) | **Verde ODS** | `#00B140` | Identidad específica para sostenibilidad. |

### Colores de Interfaz
*   **Texto Principal:** `#111827` (Antracita) - Máxima legibilidad.
*   **Fondo:** `#F9FAFB` (Gris Ultra-claro) - Limpieza visual.
*   **Bordes:** `#F3F4F6` - Sutileza en la separación de elementos.

---

## 🔡 Tipografía
La tipografía elegida es **Inter**, una fuente "sans-serif" optimizada para pantallas que ofrece un look moderno y técnico.

*   **Fuente:** [Google Fonts: Inter](https://fonts.google.com/specimen/Inter)
*   **Pesos sugeridos:**
    *   `300 (Light)` para párrafos ligeros.
    *   `400 (Regular)` para cuerpo de texto estándar.
    *   `600 (Semi-bold)` para subtítulos y botones.
    *   `800 (Extra-bold)` para titulares impactantes (H1).

---

## 📐 Sistema de Diseño (Tokens)
Para facilitar la implementación en `ticods.com`, se ha creado un archivo de tokens:

🔗 **[tokens.css](./tokens.css)**

### Uso básico en CSS:
```css
@import url('branding/tokens.css');

body {
    font-family: var(--ticods-font-main);
    background-color: var(--ticods-bg);
    color: var(--ticods-text);
}

.button-primary {
    background-color: var(--ticods-accent);
    border-radius: var(--ticods-radius-full);
    transition: var(--ticods-transition);
}
```

---

## 🖼️ Activos de Marca
Los archivos originales se encuentran en la carpeta `/images`:

1.  **`logo_ticods.png`**: Logo principal con texto.
2.  **`TicODS.png`**: Isotipo / Logo circular (ideal para iconos, perfiles y favicons).
3.  **`logo_ticods_letras_blanco.png`**: Versión negativa para fondos oscuros.

---

## ✨ Estilo Visual
Para mantener el nivel "Premium":
- **Radios:** Usa `12px` para contenedores y `9999px` (full) para botones de llamada a la acción.
- **Sombras:** Evita bordes negros; usa sombras suaves (`rgba(0,0,0,0.1)`) para dar profundidad selectiva.
- **Micro-animaciones:** Aplica transiciones de `0.3s` con curvas `cubic-bezier` para que la web "se sienta viva".

---

## ⚖️ Registro de Marca
**TicODS** es una marca registrada oficialmente para garantizar la integridad y el propósito del proyecto.
- **Expediente:** M4327416
- **Estado:** Concedida
- **Enlace Oficial:** [Detalle del Expediente (OEPM)](https://ceo.oepm.es/detalleExpediente?numExp=M4327416)

---
*Manual generado automáticamente para TicODS.*
