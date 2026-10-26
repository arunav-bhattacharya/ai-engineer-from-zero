-- w05/pgvector_toy.sql
-- pgvector with 3-number vectors, so you can read every number.
-- Start Postgres first with: make up
-- Run: docker compose exec -T postgres psql -U course -d course < w05/pgvector_toy.sql
CREATE EXTENSION IF NOT EXISTS vector;
SELECT extversion FROM pg_extension WHERE extname = 'vector';   -- 0.8.7 or newer for real work

DROP TABLE IF EXISTS toy_chunks;
CREATE TABLE toy_chunks (
  id        bigserial PRIMARY KEY,
  source    text NOT NULL,
  content   text NOT NULL,
  embedding vector(3) NOT NULL
);

INSERT INTO toy_chunks (source, content, embedding) VALUES
  ('autopay.md',   'AutoPay runs 2 days before the due date.', '[0.9, 0.1, 0.0]'),
  ('late-fees.md', 'The late fee is $30.',                     '[0.1, 0.9, 0.1]'),
  ('security.md',  'We never ask for your PIN.',               '[0.0, 0.2, 0.9]');

-- HNSW index for cosine distance. The operator class must match the <=> operator.
CREATE INDEX toy_chunks_hnsw ON toy_chunks USING hnsw (embedding vector_cosine_ops);

-- 1. Nearest 2 chunks to a query vector. <=> is a DISTANCE: smaller = closer.
SELECT source,
       round((embedding <=> '[0.8, 0.3, 0.0]')::numeric, 3)       AS cosine_distance,
       round((1 - (embedding <=> '[0.8, 0.3, 0.0]'))::numeric, 3) AS cosine_similarity
FROM toy_chunks
ORDER BY embedding <=> '[0.8, 0.3, 0.0]'
LIMIT 2;

-- 2. Is the index used? Three rows are too few for the planner to bother,
--    so forbid table scans for this session, then read each plan.
SET enable_seqscan = off;
-- Uses the index: ORDER BY the distance operator, ascending, with a LIMIT.
EXPLAIN SELECT source FROM toy_chunks ORDER BY embedding <=> '[0.8, 0.3, 0.0]' LIMIT 2;
-- No index: <-> is L2 distance, and the index was built for cosine.
EXPLAIN SELECT source FROM toy_chunks ORDER BY embedding <-> '[0.8, 0.3, 0.0]' LIMIT 2;
-- No index: ordering by a similarity expression, highest first.
EXPLAIN SELECT source FROM toy_chunks ORDER BY 1 - (embedding <=> '[0.8, 0.3, 0.0]') DESC LIMIT 2;
RESET enable_seqscan;
