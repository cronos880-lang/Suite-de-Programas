# Suite de Programas B

Aplicación principal de Windows para acceder a las herramientas independientes de la Suite de Programas.

> **Estado del repositorio (22/12/2026): documentación inicial publicada. El código fuente de la versión oficial todavía NO se ha incorporado.** No descargar este repositorio suponiendo que contiene una Suite ejecutable.

## Versión de referencia

- **Suite de Programas B V0.3.4**: última versión **oficial aprobada** por el propietario el **11/11/2026**, tras sus pruebas en Windows.
- **V0.3.3**: versión histórica que se debe conservar como recuperable.
- **Suite CAD V0.4**: proyecto anterior y diferente; **no** es la versión fuente de Suite de Programas B.
- El archivo histórico identificado para recuperar el código es `Suite_de_Programas_B_V0_3_4_PRUEBAS_COMPLETA(1).zip`, compartido en otro chat del proyecto. **No se ha podido abrir desde la sesión que realizó esta publicación.** La palabra «PRUEBAS» forma parte del nombre del ZIP histórico, pero la aprobación de V0.3.4 se registró después.

## ¿Qué hace?

Lanzador gráfico, modular, de programas instalados de forma independiente. La integración **no debe alterar los motores originales**. Según el historial del proyecto, el lanzador utiliza Node.js, consulta las rutas de las herramientas en `Configuracion/programas.json` y abre los programas **solo cuando se seleccionan**, sin arrancarlos todos al iniciar la Suite. Esta descripción se basa en registros del proyecto, aún **no en una auditoría de código de V0.3.4**.

Las siete herramientas reconocidas en la versión oficial son:

1. Visualizador / Conversor STL → STEP
2. Vectorizador
3. RC Bodywork
4. Contabilidad Casa
5. Recambios
6. Electrical Work
7. Iconos (incorporado en V0.3.4 como aplicación independiente; versión V0.1.5)

Las versiones instaladas concretas de los seis módulos anteriores a Iconos requieren comprobación sobre la instalación/código real.

## Documentación para continuar con otra IA

- [Informe técnico y estado de recuperación](docs/INFORME_TECNICO_SUITE_B.md)
- [Documento de traspaso para otra IA](docs/TRASPASO_OTRA_IA.md)
- [Reglas para agentes y desarrollo](AGENTS.md)

## Repositorios de herramientas relacionados

- [Vectorizador](https://github.com/cronos880-lang/Vectorizador)
- [BodyWork](https://github.com/cronos880-lang/BodyWork)
- [Contabilidad_Casa](https://github.com/cronos880-lang/Contabilidad_Casa)
- [Recambios](https://github.com/cronos880-lang/Recambios)
- [Electrical-Work](https://github.com/cronos880-lang/Electrical-Work)
- [Iconos](https://github.com/cronos880-lang/Iconos)

Los repositorios de los módulos no equivalen a su incorporación automática a la Suite. Hay que comprobar sus rutas, versiones instaladas y compatibilidad.

## Publicación y seguridad

No publicar archivos personales de contabilidad, proyectos, imágenes privadas, configuraciones locales, credenciales, entornos virtuales, copias de seguridad ni instaladores de terceros sin verificar su licencia. El código de la Suite B debe incorporarse tras recuperar y revisar el ZIP oficial, **sin reconstruirlo ni sustituirlo por el código de la Suite CAD antigua**.

Este repositorio es público. No se ha generado una nueva versión oficial ni una release.
