# Suite de Programas B

Lanzador gráfico local para Windows que centraliza **siete herramientas independientes**. Cada aplicación se vincula a su propio ejecutable y **solo se inicia cuando el usuario pulsa «Abrir programa»**. La Suite no incluye ni reescribe los motores de sus herramientas.

**Referencia de producto:** Suite de Programas B **V0.3.4**, aprobada por el propietario el **11/11/2026** tras sus pruebas en Windows. El ZIP de origen conserva «PRUEBAS» en su nombre y en los textos históricos porque fue generado antes de esa aprobación. El repositorio conserva el código original sin cambiarlo ni declarar una versión nueva.

**No confundir con la antigua Suite CAD V0.4**, una aplicación distinta.

## Requisitos verificados

- Windows 10/11 para ejecutar programas enlazados, abrir el navegador y controlar el foco de sus ventanas.
- Node.js instalado y accesible como `node.exe`. El original indica Node.js v24 en el equipo de destino; en esta revisión se han superado comprobaciones con Node.js **v22.16.0** en Linux. No requiere paquetes npm.
- Aplicaciones de destino instaladas por separado.

## Puesta en marcha en Windows

1. Descarga el código desde GitHub y extrae los archivos manteniendo las carpetas `Interfaz` y `Configuracion`.
2. Si ya tenías una Suite instalada, guarda previamente **`Configuracion/programas.json`**. No lo reemplaces durante una actualización.
3. Ejecuta `INICIAR_SUITE_B.bat`. Mantén abierta la consola mientras uses el menú.
4. El navegador abre el menú local. Si no se abre automáticamente, usa la URL `http://127.0.0.1:PUERTO/` mostrada en la consola; **el puerto cambia en cada inicio**.
5. En cada tarjeta, pulsa **Vincular** → **Buscar...** → selecciona el `.exe`, `.bat`, `.cmd`, `.lnk`, `.py`, `.html` o `.htm` de la aplicación **independiente** → **Guardar ruta**.
6. Pulsa **Abrir programa** cuando quieras ejecutarla. No se abren las siete aplicaciones al arrancar la Suite.

Para Iconos el destino es su **`Iconos.exe` instalado**, no `Iconos_Setup_V0.1.5.exe`.

**Configuración local:** `Configuracion/programas.json` se genera al vincular y **no se versiona** en GitHub. Conserva este archivo al actualizar; contiene las rutas del ordenador. La Suite no alberga datos, fotografías ni libros de contabilidad de las aplicaciones.

## Herramientas del catálogo V0.3.4

| ID interno | Aplicación | Texto de versión en el código original |
| --- | --- | --- |
| `visor` | Visualizador STL → STEP | V4.0 en Suite · R18 referencia |
| `vector` | Vectorizador | V2.6 |
| `rc` | RC Bodywork | V1.12.1 · En desarrollo |
| `conta` | Contabilidad Casa | V0.3.11 independiente |
| `recambios` | Recambios | V0.2.6 |
| `electrical` | Electrical Work | V0.38.3 · Compacto V0.4 en pruebas |
| `iconos` | Iconos | V0.1.5 · Oficial |

**Atención:** la versión mostrada en la tarjeta es un **texto fijo de catálogo**, no una lectura automática de la versión realmente instalada. Verifica cada ruta y ejecutable antes de tomarla como versión real.

## Estructura

```text
.
├── INICIAR_SUITE_B.bat
├── servidor.js
├── Interfaz/
│   ├── index.html
│   ├── app.js
│   └── styles.css
├── Configuracion/
│   └── LEEME.txt                 # programas.json se genera localmente
├── CAMBIOS_V0_2.txt
├── CAMBIOS_V0_3.txt
├── CAMBIOS_V0_3_1.txt
├── CAMBIOS_V0_3_2.txt
├── CAMBIOS_V0_3_3.txt
├── CAMBIOS_V0_3_4_PRUEBAS.txt
├── LEEME_PRIMERO.txt
├── PRUEBAS_Y_LIMITES.txt
├── AGENTS.md                     # instrucciones para otras IA
├── docs/                         # informe y traspaso técnico
└── tests/test_smoke.py           # pruebas de servidor sin Windows
```

Los archivos originales del ZIP se conservan **sin alterar**. Los documentos GitHub, `.gitignore` y el test se añadieron para facilitar mantenimiento.

## Documentación de traspaso

- [Informe técnico: arquitectura, seguridad, instalación, versiones y pruebas](docs/INFORME_TECNICO_SUITE_B.md)
- [Guía de traspaso para otra IA](docs/TRASPASO_OTRA_IA.md)
- [Instrucciones para agentes](AGENTS.md)
- [Histórico completo de entrega V0.3.4](Versiones_historicas/Suite_de_Programas_B_V0_3_4_PRUEBAS_COMPLETA.zip)

## Seguridad y estado de pruebas

El servidor escucha solo en `127.0.0.1`, exige `Host` local y token+origen válido en acciones POST; el token cambia en cada inicio. Las rutas que el usuario guarda permiten iniciar archivos locales, por lo que **solo deben vincularse aplicaciones de confianza**. No es una aplicación diseñada para exposición a Internet.

En esta publicación: integridad del ZIP, sintaxis JS y **16 comprobaciones funcionales** de servidor superadas con Node v22.16.0 en Linux; no se ha podido validar la apertura de `.exe` ni el orden de ventanas en el Windows del propietario. El historial de aprobación V0.3.4 se conserva; publicar este código **no equivale a una nueva aprobación**.

No se han incorporado motores, datos ni licencias de terceros. **No se ha determinado una licencia abierta para el código propio**; solicitar autorización del titular antes de reutilizarlo fuera del proyecto.
