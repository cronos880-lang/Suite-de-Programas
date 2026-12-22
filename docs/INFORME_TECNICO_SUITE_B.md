# Informe técnico — Suite de Programas B V0.3.4

**Auditoría del ZIP recibido:** 22/12/2026. **Repositorio:** `cronos880-lang/Suite-de-Programas` (`main`).  
**ZIP de referencia:** `Suite_de_Programas_B_V0_3_4_PRUEBAS_COMPLETA(2).zip`. SHA-256: `e3e374e16521cc36a45585f9a87f3fae6fdfd30947f411cecb738165fe189232`.

## 1. Identidad, estado y alcance

Se ha examinado el **ZIP real** de **Suite de Programas B V0.3.4**, no el de la antigua **Suite CAD V0.4**. Su aplicación es un **lanzador local para Windows** con menú gráfico HTML/CSS/JavaScript y un servidor Node.js que abre herramientas independientes. No es un motor CAD ni contiene instalaciones de los siete programas.

La distribución examinada se denominó **«V0.3.4 PRUEBAS»** cuando se empaquetó el **11/11/2026**. Posteriormente el propietario **aprobó V0.3.4 como versión oficial el 11/11/2026**, según el historial del proyecto, tras probarla en Windows. Es importante preservar **ambos hechos**: documentación original redactada antes de la aprobación y aprobación posterior no reflejada en el ZIP. **V0.3.3 permanece como versión histórica recuperable.**

Esta publicación sube el código original y el archivo ZIP histórico; no crea una nueva versión de software, release ni etiqueta.

## 2. Inventario exacto de archivos del ZIP

**14 archivos, 60.462 bytes descomprimidos, ZIP de aproximadamente 25 KB**; ninguno es un motor/instalador de otro programa. No existe `AGENTS.md` ni `Configuracion/programas.json` en el ZIP original. El AGENTS.md presente en GitHub es documentación de coordinación creada posteriormente.

- **Arranque:** `INICIAR_SUITE_B.bat` (verifica `node.exe` y ejecuta `servidor.js`).
- **Servidor:** `servidor.js` (Node.js nativo HTTP/FS/crypto/path/child_process).
- **Interfaz:** `Interfaz/index.html`, `Interfaz/app.js`, `Interfaz/styles.css` (HTML/CSS/JavaScript sin framework ni recursos remotos).
- **Configuración:** `Configuracion/LEEME.txt` (la ruta real `Configuracion/programas.json` aparece solo después de vincular herramientas).
- **Historial:** `CAMBIOS_V0_2.txt`, `CAMBIOS_V0_3.txt`, `CAMBIOS_V0_3_1.txt`, `CAMBIOS_V0_3_2.txt`, `CAMBIOS_V0_3_3.txt`, `CAMBIOS_V0_3_4_PRUEBAS.txt`.
- **Información de uso/pruebas históricas:** `LEEME_PRIMERO.txt`, `PRUEBAS_Y_LIMITES.txt`.

## 3. Arquitectura y flujo de ejecución comprobados en código

```mermaid
flowchart TD
  U[Usuario abre INICIAR_SUITE_B.bat] --> N[Node.js ejecuta servidor.js]
  N --> H[Servidor HTTP 127.0.0.1:puerto libre]
  H --> W[Navegador: Interfaz/index.html y app.js]
  W --> A[GET /api/apps: catálogo + rutas configuradas]
  W --> C{Elige una tarjeta}
  C --> X[POST /api/explorar: navegar por carpetas]
  X --> G[POST /api/guardar: registra ruta]
  C --> O[POST /api/abrir: abrir el archivo vinculado]
  O --> PS[PowerShell Start-Process en Windows]
  PS --> T[Herramienta instalada fuera de Suite]
  G --> J[Configuracion/programas.json local]
```

- `server.listen(0, '127.0.0.1')` usa **puerto efímero** en bucle local.
- Arranque bajo demanda: `server.js` solo ejecuta `powershellLaunch()` al recibir `/api/abrir`. **No inicia ninguna de las siete herramientas cuando se abre el menú.**
- Los procesos abiertos son **independientes**: `/api/salir` cierra el servidor del menú, **no** los motores externos.
- La Suite conserva la ventana del navegador abierta, sin minimizar. Se intenta ordenar el foco mediante funciones nativas de Windows llamadas desde PowerShell. No es garantía para programas lanzados indirectamente (`.bat/.cmd/.lnk`) ni con múltiples procesos.
- `Interfaz/app.js` solicita `/api/apps` y construye las tarjetas de catálogo; el botón «Vincular» abre el explorador integrado y exige «Guardar ruta» antes de persistir cambios.
- La tabla `CATALOG` está **codificada estáticamente** en `servidor.js`. `version` es una **etiqueta**, no detección dinámica de la versión instalada.

### Catálogo exacto codificado

| ID | Nombre | Etiqueta de versión en código |
| --- | --- | --- |
| `visor` | Visualizador STL → STEP | `V4.0 en Suite · R18 referencia` |
| `vector` | Vectorizador | `V2.6` |
| `rc` | RC Bodywork | `V1.12.1 · En desarrollo` |
| `conta` | Contabilidad Casa | `V0.3.11 independiente` |
| `recambios` | Recambios | `V0.2.6` |
| `electrical` | Electrical Work | `V0.38.3 · Compacto V0.4 en pruebas` |
| `iconos` | Iconos | `V0.1.5 · Oficial` |

La existencia de estas etiquetas **no garantiza** que ese ejecutable esté enlazado, instalado o probado en el Windows del usuario.

## 4. API y configuración

### Rutas

| Método | Ruta | Cometido |
| --- | --- | --- |
| `GET` | `/`, `/index.html`, `/app.js`, `/styles.css` | Cargar recursos estáticos permitidos explícitamente. |
| `GET` | `/api/apps` | Devolver las siete aplicaciones, ruta configurada y estado de existencia. |
| `POST` | `/api/explorar` | Navegar por carpetas locales y listar ejecutables/lanzadores. |
| `POST` | `/api/guardar` | Validar y guardar la ruta de un programa. |
| `POST` | `/api/desvincular` | Limpiar únicamente la ruta del programa y último lanzamiento. |
| `POST` | `/api/abrir` | Ejecutar mediante PowerShell en Windows el archivo previamente validado. |
| `POST` | `/api/salir` | Cerrar el servidor del menú. |

### Formato JSON real

Se genera cuando el usuario vincula por primera vez una herramienta. **Ejemplo ficticio de esquema** (no usarlo como configuración real):

```json
{
  "version": 1,
  "programas": {
    "visor": "",
    "vector": "",
    "rc": "",
    "conta": "",
    "recambios": "",
    "electrical": "",
    "iconos": ""
  }
}
```

Las rutas se validan como archivo existente con extensión permitida: `.exe`, `.bat`, `.cmd`, `.lnk`, `.py`, `.html`, `.htm`. Se exige Windows para validar y abrir salvo **interruptor de pruebas** `SUITE_TEST_ALLOW_POSIX=1` usado únicamente en entornos de test.

La escritura de configuración usa archivo temporal `Configuracion/.programas-<pid>.tmp` y después renombrado atómico; guarda únicamente rutas y un número de versión de esquema. La carpeta debe ser escribible. **Nunca publicar el `programas.json` real**, ya que contiene rutas locales del equipo.

## 5. Seguridad y privacidad

**Protecciones verificadas en la fuente:**

- Acceso HTTP restringido a `127.0.0.1` y comprobación estricta de cabecera `Host`.
- Token aleatorio de **32 bytes**, transmitido como hexadecimal en el HTML local, y validación de `Origin` y `X-Suite-Token` en POST.
- Política CSP, `X-Frame-Options: DENY`, `nosniff` y `Cache-Control: no-store`.
- Lista cerrada de endpoints/recursos; no sirve rutas arbitrarias del sistema como contenido HTTP.
- Identificadores de programa restringidos al catálogo; rutas con controles/caracteres no válidos rechazadas.
- Las rutas de ejecución se pasan a PowerShell mediante variable de entorno, **no** interpoladas directamente en el código PowerShell.
- El menú no copia, modifica ni borra los archivos de los siete programas.

**Límites:** el explorador integrado puede leer ubicaciones locales que el proceso tenga permiso de consultar; las acciones de abrir ejecutan los archivos de confianza que el usuario haya vinculado. No expongas el servidor ni compartas el token; no vincules fuentes dudosas. El proceso de la Suite debe correr sin privilegios elevados. El ZIP no trae credenciales, libros, bases de datos ni ejecutables de los módulos; no se ha comprobado el contenido de ninguna instalación independiente.

**Revisión de licencias:** no hay `LICENSE` ni dependencias npm en el ZIP; usa Node.js y componentes nativos de Windows. La publicación no otorga por sí misma una licencia de redistribución general.

## 6. Requisitos, ejecución y mantenimiento

- **Plataforma destino:** Windows 10/11.
- **Runtime:** Node.js instalado y disponible como `node.exe` en PATH. No existe `package.json` ni se requiere `npm install`.
- **Entradas de la Suite:** `INICIAR_SUITE_B.bat` → `servidor.js` → navegador local.
- **Navegador:** abre automáticamente la URL local desde PowerShell en Windows; si falla, la consola muestra la URL.
- **Persistencia de rutas:** `Configuracion/programas.json`. **Realizar copia de seguridad antes de reemplazar carpeta, y no mezclar con la Suite CAD antigua.**
- **Integración de nuevos programas:** modificar el catálogo y su representación si es necesario, mantener ID estable, validar ruta de arranque, conservar configuración vieja, probar con siete módulos existentes, y distinguir aprobación de prueba.
- **Actualización de herramientas:** su versión y su instalación son independientes; si se mantiene la ruta vinculada, no hace falta publicar una versión nueva de la Suite.

## 7. Historia resumida y relación con aprobación

| Registro del ZIP | Cambios funcionales |
| --- | --- |
| V0.2 | Diseño compacto y menú lateral reducido. |
| V0.3 | Intento de selector nativo Windows, reemplazado posteriormente. |
| V0.3.1 | Explorador integrado en la web para evitar selector nativo bloqueado. |
| V0.3.2 | Cambios en foco y maximización para abrir apps delante. |
| V0.3.3 | Evita minimizar el menú para que reaparezca al cerrar la app. |
| V0.3.4 | Séptima app `iconos`; versiones e indicadores de UI actualizados. |

V0.3.4 se empaquetó como prueba; el historial posterior del proyecto registra su **aprobación por el propietario**. No se han editado los textos históricos para reflejarla retroactivamente.

## 8. Pruebas ejecutadas en esta revisión (Linux)

| Verificación | Resultado | Alcance |
| --- | --- | --- |
| ZIP `testzip()` y enumeración | **OK** | 14 archivos, CRC íntegro, SHA-256 registrado. |
| `node --check servidor.js` | **OK** | Node.js v22.16.0. |
| `node --check Interfaz/app.js` | **OK** | Node.js v22.16.0. |
| Pruebas automáticas de servidor | **16 comprobaciones superadas** | HTTP/recursos, catálogo siete apps, sin arranque automático, errores 403/404/400/501, guardar/desvincular, explorador, salida. |
| Inicio de `.exe`/`.bat` en Windows | **NO probado aquí** | Requiere Windows. |
| Foco, maximización y retorno al menú | **NO probado aquí** | Requiere aplicaciones y Windows reales. |
| Renderizado automatizado de Chromium | **Inconcluso** | Intento de captura superó el límite de ejecución; no se declara prueba visual. |

La prueba funcional no es aprobación. El registro histórico del usuario sí recoge una aprobación previa de la **V0.3.4**.

## 9. Pendientes y recomendaciones para otra IA

1. Clonar el repositorio y leer `AGENTS.md`, `README.md`, este informe y código real antes de actuar.
2. Confirmar instalación Windows y vigencia de las rutas en `Configuracion/programas.json` **sin publicar sus valores**.
3. Probar apertura real de las siete herramientas, compatibilidad de rutas `.bat/.lnk`, foco y regreso del menú con dos monitores.
4. Mantener el código original de V0.3.4 sin alteraciones hasta una petición explícita de modificación.
5. Si se realizan mejoras, añadir pruebas de regresión y documentar ejecutables/casos de borde y procedimientos de recuperación.
6. Comprobar si existen desarrollos posteriores en los repositorios específicos de cada herramienta: su historial en otros chats puede estar desactualizado.
7. Solo el usuario aprueba nuevas versiones oficiales; la subida a GitHub no cambia ese estado.

## 10. Herramientas evaluadas

- **Usadas:** inspección segura del ZIP, análisis manual de código, Node.js v22.16.0 y pruebas HTTP locales, GitHub para publicación.
- **Chromium:** intento de prueba visual, inconcluso por límite del entorno; no se da por superado.
- **ArtCraft, REA, Godot, Rust:** no necesarios para reproducir un lanzador Node.js existente sin modificar su arquitectura ni instalar dependencias. No se confirmó acceso efectivo a REA y no se realizaron análisis mediante él.

**Conclusión:** este informe se basa en los **14 archivos originales revisados** y pruebas reales ejecutadas en este entorno. Se preserva la separación de Suite B y Suite CAD, la versión aprobada, los datos locales y la arquitectura modular.
