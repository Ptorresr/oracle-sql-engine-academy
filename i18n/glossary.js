(() => {
  'use strict';
  const terms = [
    'SQL', 'Oracle Database', 'Oracle AI Database', 'Oracle RAC', 'Exadata',
    'Data Guard', 'GoldenGate', 'Select AI', 'AI Vector Search', 'JSON Relational Duality',
    'Buffer Cache', 'Shared Pool', 'PGA', 'SGA', 'TEMP', 'REDO', 'UNDO',
    'HNSW', 'IVF', 'RAG', 'MCP', 'ROWID', 'DBWR', 'LGWR',
    'HASH JOIN', 'NESTED LOOPS', 'SORT MERGE JOIN', 'TABLE ACCESS FULL',
    'INDEX RANGE SCAN', 'INDEX UNIQUE SCAN', 'SMART SCAN', 'Smart Scan',
    'Storage Index', 'Cache Fusion', 'Query Rewrite', 'COMMIT', 'ROLLBACK',
    'NULL', 'TRUE', 'FALSE', 'UNKNOWN', 'SELECT', 'INSERT', 'UPDATE', 'DELETE',
  ];
  globalThis.OracleI18nGlossary = Object.freeze({ terms: new Set(terms) });
})();
