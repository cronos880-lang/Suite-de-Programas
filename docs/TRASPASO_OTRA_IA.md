# Traspaso para otra IA — Suite de Programas B

## Tu misión y el programa correcto

Este repositorio es **`cronos880-lang/Suite-de-Programas`**. Trabaja sobre **Suite de Programas B V0.3.4**, **no** sobre la antigua Suite CAD V0.4. La V0.3.4 se empaquetó con la palabra «PRUEBAS», pero fue **aprobada posteriormente por el propietario el 11/11/2026**. Conservar V0.3.3 como referencia histórica.

**Código fuente original publicado:** `servidor.js`, `INICIAR_SUITE_B.bat`, `Interfaz/index.html`, `Interfaz/app.js`, `Interfaz/styles.css`, `Configuracion/LEEME.txt`, seis ficheros `CAMBIOS_*.txt`, `LEEME_PRIMERO.txt` y `PRUEBAS_Y_LIMITES.txt`. No se han editado los originales. El ZIP original histórico se conserva bajo `Versiones_historicas/`.

## Qué hace exactamente

- Lanzador web **local**, con **Node.js nativo** (sin npm), en `127.0.0.1` y puerto efímero.
- Muestra siete tarjetas con nombre y etiqueta de versión fija: `visor`, `vector`, `rc`, `conta`, `recambios`, `electrical`, `iconos`.
- Guarda rutas de sus ejecutables/lanzadores en `Configuracion/programas.json`, creado al vincular, **no versionado**.
- **No inicia ningún programa por adelantado**. Abre bajo demanda desde `POST /api/abrir` con PowerShell Windows.
- Integra buscador de carpetas **dentro de la interfaz**, sin selector nativo de Windows (se sustituyó en V0.3.1 por bloqueo).
- Mantiene la Suite abierta detrás del programa, sin minimizarla (V0.3.3). El comportamiento de foco depende de las aplicaciones y Windows.
- Cierra únicamente el menú al pulsar «Salir del menú»; deja las herramientas independientes abiertas.

## Primera lectura obligatoria

1. `AGENTS.md` — seguridad, límites y procedimiento de desarrollo.
2. `README.md` — requisitos y arranque Windows.
3. `docs/INFORME_TECNICO_SUITE_B.md` — arquitectura y pruebas realizadas, estado y pendientes.
4. `servidor.js` — catálogo, configuración, seguridad HTTP, rutas REST y lanzamiento PowerShell.
5. `Interfaz/app.js`, `index.html`, `styles.css` — selección, diálogo, explorador, interfaz y foco.
6. `CAMBIOS_*.txt`, `LEEME_PRIMERO.txt` — decisiones históricas y compatibilidad.

## Reglas críticas

- **Nunca cambiar los motores de las siete herramientas** al trabajar solo en el lanzador.
- **Nunca subir a GitHub** `Configuracion/programas.json`, datos de Contabilidad, proyectos, imágenes privadas, inventarios, claves, entornos locales ni backups.
- La Suite B **no incluye** los programas externos; solo enlaces de ruta. Sus versiones en tarjetas son **fijas**, no medición de lo instalado.
- **No iniciar los módulos hasta que el usuario los seleccione.** No cambiar a arranque conjunto por comodidad.
- Antes de modificar el proyecto, examina el código actual y posibles desarrollos/commits posteriores. Prioriza cambios localizados.
- **No crear versiones/release/ZIP por cada cambio ni aprobar por cuenta propia.** Solo el propietario decide versiones oficiales.
- Commits y push ordinarios del encargo están autorizados en la rama de trabajo, **sin force-push**, borrado de historial ni datos privados.
- Verifica compatibilidad Windows y pruebas de regresión, preserva V0.3.4 recuperable y documenta lo no probado.
- Valora ArtCraft/REA/Godot/Rust solo cuando aporten valor real, y verifica conexión/licencias antes de usarlos.

## Ejecución y pruebas mínimas

- Windows 10/11 + Node.js: doble clic en `INICIAR_SUITE_B.bat`. No usa `npm install`.
- Para sintaxis: `node --check servidor.js` y `node --check Interfaz/app.js`.
- Para smoke HTTP en Linux o Windows con Python estándar disponible: `python tests/test_smoke.py` (usa Node.js, pruebas sin ejecutar aplicaciones externas).
- En Windows **real**, comprobar las siete rutas de ejecución, maximización/foco, regreso al menú y preservación de `Configuracion/programas.json`.

No confundir pruebas de Linux con las de Windows. Las pruebas de esta publicación superaron 16 comprobaciones HTTP/validación/seguridad. **Chromium no completó la validación visual automática en este entorno.**

## Si el propietario solicita cambios

Antes: comprobar rama y estado GitHub, leer `AGENTS.md`, confirmar requisito, auditar rutas y archivos relevantes. Durante: conservar la base estable, modificar solo lo necesario, evitar nueva dependencia sin permiso, probar y corregir. Después: especificar cambios, pruebas, límites y commit; no declarar versión oficial nueva sin aprobación.

**Informe completo:** [`INFORME_TECNICO_SUITE_B.md`](INFORME_TECNICO_SUITE_B.md).
