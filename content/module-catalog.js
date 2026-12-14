window.oracleAcademyModules = Object.freeze([
  {
    id: "joins",
    title: "JOINs en Oracle SQL",
    track: "Oracle SQL · Disponible",
    description: "Relaciones, resultados, planes y lectura conceptual del motor.",
    action: "Abrir módulo",
    target: "join-module",
    status: "available"
  },
  {
    id: "performance",
    title: "SQL Performance",
    track: "Optimización · Laboratorio",
    description: "Comparación reproducible entre HASH JOIN, NESTED LOOPS y SORT MERGE JOIN.",
    action: "Abrir comparación",
    target: "comparison",
    status: "available"
  },
  {
    id: "database-performance",
    title: "Database Internals & Performance",
    track: "Oracle Database · Laboratorio local",
    description: "Cinco experiencias deterministas sobre Buffer Cache, PGA/TEMP, cardinalidad, diagnóstico de planes y comparación de hipótesis.",
    action: "Abrir Performance Lab",
    target: "database-performance",
    status: "lab"
  },
  {
    id: "ai-database",
    title: "AI SQL Intelligence",
    track: "Planes DBMS_XPLAN · Laboratorio local",
    description: "Importación segura de planes, cardinalidad, insights, What If y tutor basado en reglas.",
    action: "Abrir Intelligence Lab",
    target: "intelligence",
    status: "lab"
  },
  {
    id: "ai-internals",
    title: "Oracle AI Database Internals",
    track: "AI Vector Search · Disponible",
    description: "Cinco laboratorios deterministas sobre vectores, Hybrid Search, Select AI, RAG y flujos agénticos.",
    action: "Abrir AI Internals Lab",
    target: "ai-internals",
    status: "lab"
  },
  {
    id: "architecture-explorer",
    title: "AI Architecture Explorer",
    track: "OCI Architecture · Disponible",
    description: "Tres arquitecturas educativas, canvas SVG, Builder, flujos, controles y guía de despliegue conceptual.",
    action: "Explorar arquitectura",
    target: "architecture-explorer",
    status: "lab"
  },
  {
    id: "architecture-challenges",
    title: "Architecture Challenges",
    track: "Evaluación · Disponible",
    description: "Tres desafíos de Retail, Finanzas y Operaciones para construir y evaluar arquitecturas con evidencia.",
    action: "Resolver desafíos",
    target: "architecture-challenges",
    status: "lab"
  },
  ...(window.oracleMasterReleaseCatalog?.active()||[]).map(m=>({id:m.id,title:m.title,track:'MASTER RELEASE · LABORATORIO PREMIUM',description:m.why,action:'Abrir capítulo',target:m.id,status:'lab'})),
  ...(window.oracleExpertReleaseCatalog?.active()||[]).map(m=>({id:m.id,title:m.title,track:'EXPERT RELEASE · LABORATORIO PREMIUM',description:m.why,action:'Abrir capítulo',target:m.id,status:'lab'}))
]);
