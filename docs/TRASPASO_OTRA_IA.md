# Traspaso de Suite de Programas B a otra IA

## Contexto esencial

Trabaja en el repositorio **`cronos880-lang/Suite-de-Programas`**. El programa de interés es **Suite de Programas B** (NO la antigua Suite CAD).

La referencia oficial es **V0.3.4**, aprobada por el propietario el **11/11/2026** en Windows; conservar la V0.3.3. V0.3.4 integró Iconos V0.1.5 como séptima aplicación. El programa es un **lanzador gráfico modular** para programas Windows independientes, que deben arrancar únicamente cuando se seleccionan. Según el historial, utiliza un lanzador local Node.js y rutas descritas en `Configuracion/programas.json`. **Verificarlo con los archivos originales, no tomarlo como código inspeccionado.**

Las siete entradas históricas son: Visor/Conversor STL→STEP; Vectorizador; RC Bodywork; Contabilidad Casa; Recambios; Electrical Work; Iconos.

## Situación de los archivos

**MUY IMPORTANTE:** en la creación de esta documentación no se pudo recuperar el archivo histórico `Suite_de_Programas_B_V0_3_4_PRUEBAS_COMPLETA(1).zip`, compartido en otro chat. Por ello, **el código fuente original de la Suite B no se ha subido aún a este repositorio**. Los archivos que sí hay son documentación de traspaso.

La antigua Suite CAD V0.4 puede estar disponible en otros historiales, pero **es un programa distinto** y no debe publicarse como Suite B V0.3.4.

## Tarea al recibir el ZIP original

1. Verificar SHA-256, integridad ZIP, listado de archivos y `AGENTS.md` si existe.
2. Revisar código, configuración `Configuracion/programas.json`, lanzadores, dependencias, recursos UI y licencias.
3. Distinguir archivos propios de código, instaladores, dependencias externas, configuraciones de equipo, datos reales y copias de seguridad.
4. Subir **el código original de Suite B V0.3.4 y recursos redistribuibles seguros** al repositorio, sin sobrescribir trabajo ni crear versiones inventadas.
5. Preparar una configuración de ejemplo **basada en las claves reales**, dejando rutas locales fuera del repositorio.
6. Identificar con exactitud cómo instalar, ejecutar, actualizar y recuperar el programa en Windows, y actualizar README e informe.
7. Ejecutar pruebas automáticas posibles; solicitar o esperar pruebas del propietario en su Windows para validar comportamiento real (no declararlas efectuadas sin evidencia).
8. Confirmar al propietario commit/rama, archivos publicados, exclusiones por privacidad y pendientes de prueba.

## Principios de ingeniería y control

- No modificar motores de programas aprobados.
- Actualizar los módulos de manera independiente.
- Mantener arranque diferido y separación entre UI de Suite y ejecutables de cada módulo.
- No borrar datos o historial, ni hacer force-push.
- No incorporar dependencias ni hacer cambios de arquitectura sensibles sin consultar.
- Evaluar ArtCraft, REA, Godot, Rust y alternativas en cada encargo técnico según disponibilidad y utilidad; no introducirlas si no aportan valor.
- Distinguir **última desarrollada, publicada, probada y aprobada**.
- Las versiones oficiales solo las aprueba el propietario.
- No generar releases, etiquetas o ZIP en cada push; hacerlo únicamente en entregas solicitadas.

El informe completo está en [INFORME_TECNICO_SUITE_B.md](INFORME_TECNICO_SUITE_B.md).
