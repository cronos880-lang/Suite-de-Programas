# AGENTS.md — Suite de Programas B

## Identidad y estados

Repositorio: `cronos880-lang/Suite-de-Programas`. La referencia aprobada por el propietario es **Suite de Programas B V0.3.4 (11/11/2026)**. No confundir con antigua **Suite CAD V0.4**. El ZIP de origen V0.3.4 se llamó «PRUEBAS» antes de su aprobación; preservar textos originales. **No aprobar versiones ni publicar releases por iniciativa propia.**

## Antes de cambiar código

1. Leer `README.md`, `docs/INFORME_TECNICO_SUITE_B.md`, `docs/TRASPASO_OTRA_IA.md` y los `AGENTS.md` adicionales si se añadiesen.
2. Inspeccionar **la rama y código reales en GitHub** y revisar últimos commits (puede haber trabajo posterior con Codex).
3. Identificar con exactitud qué rutas, archivos, datos y módulos se verán afectados; distinguir hechos comprobados, hipótesis y límites de prueba.
4. Evaluar ArtCraft, REA, Godot, Rust y alternativas autorizadas si aportan valor; verificar acceso real antes de suponer que están disponibles; no incorporar motores o dependencias nuevas sin permiso.

## Arquitectura y seguridad que deben conservarse

- Lanzador Node.js local para Windows: `INICIAR_SUITE_B.bat` → `servidor.js` → `Interfaz/`.
- Siete aplicaciones en `CATALOG` y **arranque bajo demanda**: `visor`, `vector`, `rc`, `conta`, `recambios`, `electrical`, `iconos`.
- Las aplicaciones son **independientes**: no editar sus motores, archivos o instalaciones cuando la tarea sea solo de Suite.
- `Configuracion/programas.json` tiene rutas locales y se genera durante el uso. **No versionarlo, sobrescribirlo ni publicarlo**. No borrar datos, trabajos, fotos, inventarios, hojas Excel ni backups.
- No debilitar verificaciones de `Host`, `Origin`, token o validación de rutas. No exponer servidor públicamente ni ejecutar enlaces de fuentes no confiables.
- Mantener V0.3.4 recuperable, registrar el origen de futuras actualizaciones, compatibilidad y mecanismo de recuperación. No hacer force-push ni reescribir historial.

## Pruebas y publicaciones

- Ejecutar al menos `node --check servidor.js`, `node --check Interfaz/app.js` y `python tests/test_smoke.py` cuando esas herramientas estén disponibles.
- Diferenciar pruebas automatizadas HTTP de pruebas reales Windows (apertura, foco, maximización, retorno y doble monitor).
- Si hay fallo, investigar/corregir/repetir hasta dos veces antes de informar de bloqueos.
- Los commits y el push ordinarios de una tarea autorizada pueden efectuarse en la rama correspondiente; no generar etiqueta, release o ZIP en cada cambio. Solo el propietario aprueba versiones oficiales.
- Resumir archivos, versiones de lenguajes y herramientas, pruebas reales, pendientes, commit y límites, sin inventar resultados.

**Detalle técnico:** `docs/INFORME_TECNICO_SUITE_B.md`. La lista de versiones del `CATALOG` es texto fijo, **no garantiza** las versiones realmente instaladas.
