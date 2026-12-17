# Memoria compartida entre Codex y Claude

## Objetivo del proyecto
Pendiente de definir.

## Estado actual
Ampliación de Relay publicada en `main`.

## Último agente activo
Claude (2026-12-17).

## Cambios realizados
- 2026-12-17: la explicación de la pregunta 7 (ES y EN) añade que el SX1276 da −136 dBm en 868 y 915 MHz. Opciones y respuesta no cambian.
- 2026-12-17: `npm audit fix`. Solo cambia `package-lock.json`: vite 8.3.6 → 8.4.4, semver 6.3.1 → 6.3.2 y sus dependencias. El despliegue se detiene si `npm audit` encuentra avisos moderados o superiores.
- 2026-12-17: lección `ops4` sobre Relay, preguntas 202-211, 3 comprobaciones y 6 tarjetas (ES y EN). Corregidos dos datos previos: el relé suele ir a batería y el puerto 226 está asignado a Relay. La tabla del examen añade el aprobado, el segundo intento y el test de práctica.
- 2026-12-15: `src/lib/attempt.js` guarda el test en curso en sessionStorage (ids y semillas, no textos). Botón para abandonarlo.
- 2026-12-15: auditoría completa. Contenido corregido en `src/data/**` (ES y EN), progreso protegido en `src/lib/store.js`, simulacro y calculadoras en `src/App.jsx`, y service worker aislado por prefijo.
- 2026-12-15: `npm audit fix`. Solo cambia `package-lock.json`: cross-spawn 7.0.6 → 7.1.2 y minimatch 11.0.8 → 11.0.13.

## Decisiones técnicas
- Relay se basa en TS011-1.0.1 y RP002-1.0.5 §5.4. La lección va al final porque usa puertos, claves y comandos ya explicados.
- Los datos del examen se vieron en el buscador, no en la página oficial: su servidor rechaza la conexión desde el portátil.
- El anverso español de cada tarjeta es la clave del progreso. Si se cambia, hay que añadirlo a `RENAMED` en `src/lib/store.js`.
- El contenido distingue 1.0.3, 1.0.4 y 1.1. Las tablas EU868 y US915 muestran el plan clásico, no los DR añadidos por RP002-1.0.5.
- El service worker conserva la versión inmediatamente anterior para las pestañas abiertas, y solo borra cachés con prefijo `lorawan-ap-`.
- Los datos guardados que no se entienden se copian a la clave con sufijo `.bak` antes de escribir.

## Errores detectados
Ninguno.

## Pruebas realizadas
- 2026-12-17: 128 pruebas, lint y build correctos. Chromium en ES y EN, escritorio y móvil. Auditoría de Codex contra los PDF: 9 hallazgos, todos corregidos.
- 2026-12-15: 128 pruebas, lint y build correctos. Chromium: cambio de sección, idioma y recarga a mitad de simulacro, vencimiento y abandono.
- 2026-12-15: 115 pruebas, lint y build correctos. Chromium real: actualización desde la versión publicada, uso sin conexión, dos pestañas, importación y simulacro caducado.
- 2026-12-15: 81 pruebas, lint y build correctos; `npm audit` sin vulnerabilidades.

## Siguiente tarea
Los pendientes de TASKS.md.
