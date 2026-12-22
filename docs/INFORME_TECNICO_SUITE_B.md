# Informe técnico de Suite de Programas B

**Fecha:** 22 de diciembre de 2026  
**Destino:** GitHub, `cronos880-lang/Suite-de-Programas`  
**Propósito:** traspaso técnico y funcional, suficientemente claro para continuar con otra IA sin confundir proyectos ni estados de versión.

## 1. Resumen ejecutivo

**Suite de Programas B** es una aplicación principal para Windows que da acceso a un conjunto de programas independientes mediante una interfaz común de selección. Su finalidad es centralizar el arranque y la organización de las herramientas, **no fusionar ni reescribir los motores de sus aplicaciones**. Cada aplicación conserva su desarrollo, entregas, datos y repositorio propios. Según el historial del proyecto, el lanzador es local y usa Node.js; las rutas se gestionan desde `Configuracion/programas.json`.

**Estado de referencia:** V0.3.4 **oficial**, aprobada por el propietario el **11/11/2026** tras probarla en Windows; la V0.3.3 se conserva como histórica. La V0.3.4 incorporó **Iconos V0.1.5**, séptima herramienta. En registros previos, el archivo de distribución se denomina `Suite_de_Programas_B_V0_3_4_PRUEBAS_COMPLETA(1).zip`. **No confundir el nombre histórico del ZIP con el estado de aprobación posterior**.

**Limitación crucial de esta publicación:** el ZIP fuente no está disponible en esta sesión; este repositorio contiene **documentación**, pero **todavía no el código, ejecutables o assets originales de Suite B V0.3.4**. El informe refleja información recogida en el historial y documentos previos, no resultados de una inspección o ejecución de su código durante esta publicación.

## 2. Distinción de proyectos

| Proyecto | Estado de referencia | Función |
| --- | --- | --- |
| **Suite de Programas B** | **V0.3.4, oficial, 11/11/2026** | Lanzador principal de siete herramientas independientes. Proyecto al que pertenece **este** repositorio. |
| **Suite CAD** (anterior) | V0.4 preparada en octubre de 2026 | Desarrollo anterior con Vectorizador, Visor STL→STEP y Contabilidad Casa. **No debe usarse como sustituto del código de Suite B**. |
| Aplicaciones individuales | Versiones propias | Mantienen código, motor, datos, instalaciones, lanzadores y evolución separados. |

Estar en el proyecto organizativo «Suite de Programas» **no implica** que una aplicación ya esté integrada en la Suite B.

## 3. Inventario funcional

La V0.3.4 oficial tiene **siete entradas**, según los registros del 11/11/2026.

| Herramienta | Función | Información histórica sobre su versión; requiere verificar integración real |
| --- | --- | --- |
| Visualizador / Conversor STL → STEP | Abrir, analizar o convertir archivos 3D STL a STEP | Se ha trabajado con Visor V4.0 en Suite CAD y versiones experimentales posteriores. No asumir versión ejecutada en B sin comprobar configuración. |
| Vectorizador | Vectorización de imágenes y exportaciones CAD | V2.6 es una referencia oficial histórica del módulo; revisar su instalación actual. |
| RC Bodywork | Diseño/gestión gráfica de carrocerías RC | V1.12.1 figura como referencia histórica; hubo desarrollo posterior mediante Codex, por lo que la última versión real puede diferir. |
| Contabilidad Casa | Registro y análisis doméstico | V0.3.11 instalada y V0.3.12 de pruebas en el historial; verificar lo que realmente abre la Suite. |
| Recambios | Catálogo de recambios RC | V0.2.6 instalada en el historial; comprobar versión y ruta. |
| Electrical Work | Herramientas de trabajo/esquemas eléctricos | V0.38.3 y modalidad Compacto V0.4 aparecen en el historial; verificar ejecutable enlazado. |
| Iconos | Conversión de imágenes a iconos de Windows | **V0.1.5**, incorporada y probada desde Suite B V0.3.4. Se inicia como aplicación independiente, no como motor embebido. |

**Importante:** una versión de un módulo registrada en otro chat no demuestra que esa misma versión esté instalada o enlazada actualmente desde B.

## 4. Arquitectura conocida y contrato de integración

La arquitectura descrita en el historial es **lanzador de programas externos**, no una suite monolítica. El lanzador se ejecuta en Windows, presenta la lista gráfica de herramientas y utiliza configuración local para saber qué ejecutar.

```mermaid
flowchart TD
    A["Suite de Programas B<br/>Lanzador gráfico (Node.js, según historial)"]
    C["Configuracion/programas.json<br/>Rutas y configuración"]
    A --> C
    A --> B{"Selección de herramienta"}
    B --> V["Vectorizador"]
    B --> S["STL → STEP"]
    B --> R["RC Bodywork"]
    B --> CC["Contabilidad Casa"]
    B --> P["Recambios"]
    B --> E["Electrical Work"]
    B --> I["Iconos"]
    V & S & R & CC & P & E & I --> D["Aplicaciones independientes"]
```

Características registradas:
- **Carga diferida:** una herramienta se ejecuta cuando el usuario la selecciona, no al iniciar la Suite.
- **Independencia:** el usuario puede seguir actualizando cada aplicación por su cuenta. Una actualización del motor **no exige necesariamente** actualizar la Suite si la ruta y el archivo de entrada siguen siendo compatibles.
- **Configuración de rutas:** `Configuracion/programas.json` identifica cómo localizar las aplicaciones. Al cambiar una ruta o ejecutable, revisar este archivo.
- **Ventanas independientes:** la Suite B es esencialmente un lanzador, diferente de la interfaz integrada de la antigua Suite CAD.
- **Iconos V0.1.5:** según el historial, se enlaza a su `Iconos.exe` instalado, en lugar de copiar todo su motor dentro del lanzador.

**No verificado en fuente durante esta sesión:** versión exacta de Node.js, scripts npm, formato JSON, comandos de arranque, gestión de procesos, rutas relativas/absolutas, ficheros concretos de UI, licencias y dependencias.

## 5. Contrato de estabilidad y datos

1. **No modificar los motores** de las herramientas para integrarlas en el lanzador salvo encargo específico y revisión.
2. **No perder datos:** preservar libros Excel, JSON de compras, fotos, inventarios, diseños, ficheros de proyecto, ajustes y copias de seguridad.
3. **No sobrescribir configuraciones de máquina** al publicar o actualizar; evitar rutas fijas de un equipo.
4. **No asumir integración por proximidad:** un programa del proyecto puede seguir siendo independiente sin tener entrada en la Suite.
5. **No equiparar pruebas con aprobación:** desarrollar, probar, publicar código y aprobar versión oficial son hitos diferentes. Solo el usuario aprueba una versión oficial.
6. **No crear release/ZIP/etiqueta por cada commit:** publicar una entrega descargable únicamente cuando se solicite.
7. **No introducir nuevas dependencias, motores o cambios de arquitectura** sin revisión y autorización si la decisión es sensible.
8. **No subir datos ni secretos al repositorio público.**

## 6. Flujo de uso, mantenimiento e integración

### Uso habitual

Arrancar la Suite; seleccionar una aplicación; usarla de forma independiente. La Suite no debería cargar innecesariamente todos los motores.

### Actualización de una aplicación existente

Actualizar/probar primero su propio programa y repositorio; verificar que mantiene el ejecutable o ruta esperados por la Suite; si cambia, revisar `Configuracion/programas.json`; comprobar inicio y salida desde la Suite. La actualización de la aplicación **no es automáticamente una nueva versión aprobada de la Suite**.

### Alta de una nueva aplicación

Comprobar el programa independiente, su versión aprobada, instalación Windows, lanzador, rutas y necesidades de datos; añadir una entrada en el catálogo de la Suite y recursos de interfaz pertinentes sin tocar sus motores. Probar lanzamiento, regreso, fallo por ruta no encontrada y estabilidad de los módulos existentes. La integración requiere aprobación del propietario.

### Recuperación y publicación del código

El archivo de referencia a solicitar/recuperar es **`Suite_de_Programas_B_V0_3_4_PRUEBAS_COMPLETA(1).zip`**. Otra IA debe:

1. Leer primero las instrucciones de proyecto y los `AGENTS.md` del ZIP (si existen).
2. Inventariar y clasificar los archivos: código del lanzador, interfaz, assets, configuración, dependencias, instalaciones, datos, backups, binarios.
3. Inspeccionar por secretos, información personal y rutas locales. **No publicar** documentos de contabilidad, datos reales, credenciales ni datos de usuarios.
4. Verificar licencias antes de redistribuir binarios/componentes ajenos. Separar configuración de ejemplo de configuración local privada.
5. Subir el código y los recursos propios del lanzador, manteniendo su estructura original. No reconstruirlo a partir de Suite CAD.
6. Ejecutar verificaciones sintácticas y funcionales posibles; registrar lo no probado. **La prueba final Windows del propietario es diferente de las pruebas automáticas**.
7. Actualizar este informe con árbol de archivos, dependencias **reales**, comandos exactos, informe de pruebas, número de commit y enlaces.

## 7. Control de versiones y verificación

| Elemento | Estado al redactar |
| --- | --- |
| Última versión de la Suite B aprobada conocida | **V0.3.4**, 11/11/2026 |
| Versión histórica a conservar | V0.3.3 |
| Última versión del código que esta publicación ha inspeccionado | **Ninguna** (ZIP de B inaccesible aquí) |
| Última versión del código publicada por esta sesión | **Ninguna**; solo documentos |
| Pruebas automáticas de la aplicación | **No realizadas** en esta publicación |
| Pruebas reales Windows de V0.3.4 | Aprobación histórica registrada por el usuario |
| Estado del repositorio antes de publicar | Vacío, rama `main`, público |
| Configuración real, dependencias y licencias | Pendientes de auditoría de archivos originales |

## 8. Riesgos y pendientes

- **Prioridad 1:** recuperar el ZIP V0.3.4 exacto; sin él, no se puede afirmar que el repositorio contiene la Suite.
- **Prioridad 2:** auditar configuración, datos y licencias antes de publicar en repositorio público.
- **Prioridad 3:** documentar comandos de instalación/ejecución y la estructura real tras inspeccionar código, sin inventar scripts.
- **Prioridad 4:** comprobar qué versión de cada herramienta enlaza realmente la Suite.
- **Prioridad 5:** validar uso real en Windows antes de declarar nuevas versiones probadas o aprobadas.
- **Prioridad 6:** conservar copias recuperables de V0.3.3 y V0.3.4; no hacer push destructivo.

## 9. Herramientas consideradas

- **GitHub:** publicación de documentación mediante el conector.
- **Files / Library:** búsqueda del ZIP original V0.3.4; no localizado entre los archivos accesibles de esta sesión.
- **Node.js:** plataforma indicada en registros del proyecto; **no verificada ejecutando V0.3.4**.
- **ArtCraft, REA, Godot, Rust:** evaluados por pertinencia conceptual y descartados para esta tarea documental; no es necesario modificar motores, interfaces gráficas ni resolver cómputo CAD. No se presupone que estén instalados/conectados.

## 10. Criterio de aceptación para dar el repositorio por completo

- El **código original** del lanzador V0.3.4 y sus assets se encuentran versionados en `main` (o su rama de desarrollo correspondiente, documentada).
- Un README basado en archivos reales explica la instalación en Windows y los comandos correctos.
- No hay archivos personales ni secretos.
- Las siete entradas están documentadas a partir de la configuración real.
- Se han ejecutado las pruebas posibles y quedan identificadas las pruebas que deben hacerse en Windows.
- Se documentan rutas, estructuras y dependencias reales.
- No se cambia ni se sustituye ninguna versión oficial por iniciativa de la IA.

**Este informe no es un sustituto del código fuente.**
