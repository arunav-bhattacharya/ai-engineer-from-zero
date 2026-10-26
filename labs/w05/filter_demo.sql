-- w05/filter_demo.sql
-- See pgvector filter AFTER the approximate scan, then fix it. Random fake vectors only.
-- Needs the course Postgres (make up). Step 3 needs pgvector 0.8.0 or newer; the course image has 0.8.7.
-- Run: docker compose exec -T postgres psql -U course -d course < w05/filter_demo.sql
CREATE EXTENSION IF NOT EXISTS vector;
DROP TABLE IF EXISTS demo_chunks;
CREATE TABLE demo_chunks (
  id        bigserial PRIMARY KEY,
  product   text NOT NULL,
  embedding vector(16) NOT NULL
);

-- 10,000 random rows. About 10% are tagged 'autopay'.
INSERT INTO demo_chunks (product, embedding)
SELECT CASE WHEN random() < 0.1 THEN 'autopay' ELSE 'other' END,
       (SELECT array_agg(random())::vector(16) FROM generate_series(1, 16) WHERE g > 0)
FROM generate_series(1, 10000) AS g;

CREATE INDEX demo_chunks_hnsw ON demo_chunks USING hnsw (embedding vector_cosine_ops);
ANALYZE demo_chunks;

-- 1. Approximate search with a filter. You asked for 10 rows.
SELECT count(*) AS rows_back_with_index
FROM (SELECT id FROM demo_chunks
      WHERE product = 'autopay'
      ORDER BY embedding <=> (SELECT embedding FROM demo_chunks WHERE id = 1)   -- row 1 is the query
      LIMIT 10) AS hits;

-- 2. The same query as an exact search (index off), the source of truth.
BEGIN;
SET LOCAL enable_indexscan = off;
SELECT count(*) AS rows_back_exact
FROM (SELECT id FROM demo_chunks
      WHERE product = 'autopay'
      ORDER BY embedding <=> (SELECT embedding FROM demo_chunks WHERE id = 1)   -- row 1 is the query
      LIMIT 10) AS hits;
COMMIT;

-- 3. pgvector 0.8.0+: keep scanning the index until enough rows pass the filter.
SET hnsw.iterative_scan = strict_order;
SELECT count(*) AS rows_back_iterative
FROM (SELECT id FROM demo_chunks
      WHERE product = 'autopay'
      ORDER BY embedding <=> (SELECT embedding FROM demo_chunks WHERE id = 1)   -- row 1 is the query
      LIMIT 10) AS hits;
RESET hnsw.iterative_scan;
