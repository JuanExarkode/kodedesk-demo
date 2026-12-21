# KodeDesk – demo

Demo de la página que abre el huésped al escanear el QR del hotel: elige idioma, consulta la información del hotel y habla con el recepcionista virtual 24/7 (por texto o nota de voz).

- **Hotel ficticio** («La Barra Hotel», Las Palmas de Gran Canaria). No contiene datos reales de ningún hotel ni huésped.
- Web publicada: https://juanexarkode.github.io/kodedesk-demo/ (GitHub Pages; se actualiza sola en 1–2 minutos con cada cambio guardado en `main`).
- Recepcionista virtual: agente de ElevenLabs de prueba («KodeDesk – Demo (prueba)»).

## Qué hay en el repositorio

| Ruta | Qué es |
|---|---|
| `index.html` | La página (todo en un archivo). Lo que cambia por hotel está en el bloque `KODEDESK` del principio: nombre, color, logo, foto de cabecera, ID del agente y textos de las 8 fichas en en/es/fr. |
| `logo.svg` | Logo del hotel. |
| `hero.jpg` | Foto de fondo de la cabecera. |
| `vendor/` | SDK de ElevenLabs (versión 1.44.0, un solo archivo) y tipografía Inter, guardados aquí para que la demo no dependa de ninguna web externa salvo ElevenLabs. |
| `img/` | Fotos de las promociones (se guardan aquí, no se enlazan a otras webs, para que se vean siempre). |
| `agente/prompt.md` | Copia del prompt del agente. |
| `agente/base-de-conocimiento/` | Copia de los 8 documentos de la base de conocimiento del agente (el 08, promociones, cambia cada semana). |

## Cómo trabajamos (Juan y Dani)

1. Este repositorio es el sitio común: cualquier cambio de la demo se guarda aquí.
2. La página se publica sola desde aquí.
3. El agente vive en ElevenLabs: si se cambia el prompt o la base de conocimiento allí, se actualiza la copia de `agente/` el mismo día, y al revés.
4. Antes de editar, traer siempre los últimos cambios.

## Promociones semanales (cada lunes)

Se cambian en tres sitios, con las mismas fechas y las mismas ofertas:
1. ElevenLabs: documento «KodeDesk Demo Hotel – promotions (FICTIONAL)» (ID 4zT2SoUTETlblrE8n0DX), en inglés; el agente responde en el idioma del huésped.
2. `index.html`: bloque `promos` dentro de `KODEDESK` (fechas y las 4 promociones en en, es y fr; fotos en `promos.img`, guardadas en la carpeta `img/` del repositorio; las actuales son de Pexels, uso libre, a 1120 × 630: Sky Bar 31769337, spa 9146381, cena 12173348 y late check-out 27626174, en pexels.com/photo/<número>). Las promociones son de ejemplo: no hace falta cambiarlas cada semana.
3. `agente/base-de-conocimiento/08-promociones.md` (copia).

Exarkode
