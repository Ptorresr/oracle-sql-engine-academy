# Master Release — registro consolidado A–H

Base `b4c0ce811c32673e84ad4137411a2aef303e6c34`; rama `feature/academy-master-release`. A–H implementados. Auditoría **READY WITH CONDITIONS** para revisión/publicación de rama; merge solo con aprobación final. Este documento sustituye los checkpoints intermedios, no los resultados históricos de S9.

| Bloque | Entrega | Commit funcional local |
| --- | --- | --- |
| A | Índices/accesos, base semántica e integración incremental |856ca1e|
| B | Subconsultas y lógica ternaria |ad9585f|
| C | CTE, recursión y transformaciones |21ff633|
| D | Analíticas y frames |d90c85f|
| E | Agregados y parciales TEMP acotados |fa29641|
| F | QC/PX/TQ y distribución con procedencia |2bf6408|
| G | Diagnóstico y What-If A/B integrado |6816808|
| H | Integración22 capítulos,62 variantes, QA/documentación/auditoría |b6729bb|

## Resultado comprobado

64/64 suites locales; 191 JS+2 inline válidos; 148 referencias locales; 31 archivos protegidos S9/PNG con hash intacto. Geometría Node153 timelines/4.019 movimientos/4.851 segmentos. Chrome8.118 posiciones Master/error0 +regresión S9 1.046 y 20 Presentation/error0. Histórico S9 1.434 preservado por separado.

22 capítulos/44 enlaces catálogo-tour/69 rutas nuevas/19 fuentes Presentation/21 contextos.42 viewport-temas/192 muestras de seguimiento sin clipping de paquete; reduced motion nativo7+12; 28 challenges correctos; 57 navegaciones rápidas; Back/Forward; pausa al ocultar PX/Tuning; teclado nativo y foco modal. Preserva los15 capítulos, seisJOIN y motores S9.

En H se corrigieron escala/contraste, cursor Skip estable, CTE antes/después evaluadas de forma independiente, selector de fase aislado por track, comparaciones sin confusores default y geometrías congeladas. La cámara completa/seguimiento no cambia el modelo. Se reutilizan recursos premium existentes; sin dependencias ni PNG nuevos.

## Condiciones y evidencia

Pausas ocasionales locales, un longtask53 ms en muestra Tuning, indicador Chrome alto hasta1,1 GB tras QA intensivo. Sin garantía móvil físico, WCAG exhaustiva, offline frío ni perfil largo. No SQL/Oracle/CBO/LLM reales. [Validación](MASTER_RELEASE_VALIDATION.md),[modelos](MASTER_RELEASE_MODELS.md),[auditoría](MASTER_RELEASE_PUBLICATION_AUDIT.md),[inventario](MASTER_RELEASE_INVENTORY.md).

Evidencias reales y logs fuera del repositorio: `/tmp/academy-master-release/`. Catálogo local abierto, progreso original restaurado, simulaciones pausadas1×. [PR #14](https://github.com/Ptorresr/oracle-sql-engine-academy/pull/14) abierto, push correcto y CI funcional 4/4 SUCCESS (64/64 suites). Siguiente actividad: revisión integral del usuario. No merge ni despliegue Master hasta aprobación final.
