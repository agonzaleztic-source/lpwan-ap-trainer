# Memoria compartida entre Codex y Claude

## Objetivo del proyecto
Pendiente de definir.

## Estado actual
Auditoría publicada en `main`. La rama `prueba/simulacro-e-idioma` conserva el test en curso y está sin publicar.

## Último agente activo
Claude (2026-12-15).

## Cambios realizados
- 2026-12-15: `src/lib/attempt.js` guarda el test en curso en sessionStorage (ids y semillas, no textos). Botón para abandonarlo.
- 2026-12-15: auditoría completa. Contenido corregido en `src/data/**` (ES y EN), progreso protegido en `src/lib/store.js`, simulacro y calculadoras en `src/App.jsx`, y service worker aislado por prefijo.
- 2026-12-15: `npm audit fix`. Solo cambia `package-lock.json`: cross-spawn 7.0.6 → 7.1.2 y minimatch 11.0.8 → 11.0.13.

## Decisiones técnicas
- El anverso español de cada tarjeta es la clave del progreso. Si se cambia, hay que añadirlo a `RENAMED` en `src/lib/store.js`.
- El contenido distingue 1.0.3, 1.0.4 y 1.1. Las tablas EU868 y US915 muestran el plan clásico, no los DR añadidos por RP002-1.0.5.
- El service worker conserva la versión inmediatamente anterior para las pestañas abiertas, y solo borra cachés con prefijo `lorawan-ap-`.
- Los datos guardados que no se entienden se copian a la clave con sufijo `.bak` antes de escribir.

## Errores detectados
Ninguno.

## Pruebas realizadas
- 2026-12-15: 128 pruebas, lint y build correctos. Chromium: cambio de sección, idioma y recarga a mitad de simulacro, vencimiento y abandono.
- 2026-12-15: 115 pruebas, lint y build correctos. Chromium real: actualización desde la versión publicada, uso sin conexión, dos pestañas, importación y simulacro caducado.
- 2026-12-15: 81 pruebas, lint y build correctos; `npm audit` sin vulnerabilidades.

## Siguiente tarea
Publicar la rama en `main` cuando el usuario lo autorice. Después, los pendientes de TASKS.md.
