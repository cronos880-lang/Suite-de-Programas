# Instrucciones para agentes — Suite de Programas B

Lee `README.md` y `docs/INFORME_TECNICO_SUITE_B.md` antes de modificar el proyecto.

- **Proyecto correcto:** Suite de Programas **B**, referencia oficial **V0.3.4**. **No** sustituirlo por la antigua Suite CAD V0.4.
- **Situación inicial:** este repositorio contiene documentación de traspaso; **no** contiene todavía el código de la Suite B. Recuperar el ZIP original antes de intervenir en la aplicación.
- **Arquitectura:** lanzador para herramientas independientes, con carga bajo demanda. Revisar la fuente real antes de implementar detalles o asumir configuraciones.
- **Módulos:** Visor/Conversor STL→STEP, Vectorizador, RC Bodywork, Contabilidad Casa, Recambios, Electrical Work e Iconos.
- **Fuente del catálogo:** según historial, `Configuracion/programas.json`. Comprobar estructura y contenidos originales al recuperarla. Evitar divulgar rutas locales.
- **Seguridad:** no publicar datos personales, contabilidad real, fotos privadas, proyectos del usuario, secretos, entornos de ejecución, backups ni terceros sin permiso/licencia.
- **Versiones:** mantener V0.3.3 recuperable. No cambiar una versión oficial sin aprobación del usuario. No confundir código publicado con versión aprobada.
- **Desarrollo:** inspeccionar archivos reales y posibles `AGENTS.md` existentes, identificar versiones/dependencias documentadas, aplicar cambios localizados y efectuar pruebas funcionales y de regresión cuando sea posible.
- **GitHub:** commits y push ordinarios del encargo están autorizados en la rama de trabajo, sin force-push, borrados o reescritura. No crear releases, tags o ZIP en cada push; solo cuando se solicite una entrega.
- **Integración:** conservar programas independientes y sus motores; la Suite los lanza, no los fusiona. No asumir que toda aplicación del proyecto ya está integrada.
- **Herramientas:** evaluar ArtCraft, REA, Godot, Rust y otros medios autorizados según la tarea; comprobar acceso real y licencias. No instalar nuevas dependencias/cambiar arquitectura sin consulta cuando corresponda.
- **Informe final:** distinguir lo inspeccionado y probado de lo histórico o supuesto, detallar archivos/ramas/cambios/pruebas/limitaciones y no inventar resultados.

Este archivo es una guía para retomar el trabajo, **no una especificación obtenida del código fuente**.
