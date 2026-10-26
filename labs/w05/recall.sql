-- w05/recall.sql
-- Recall@10 of an HNSW index against exact search, at three ef_search values. Random fake vectors.
-- Needs the course Postgres (make up). Takes about 10 seconds.
-- Run: docker compose exec -T postgres psql -U course -d course < w05/recall.sql
CREATE EXTENSION IF NOT EXISTS vector;
DROP TABLE IF EXISTS recall_demo;
CREATE TABLE recall_demo (id bigserial PRIMARY KEY, embedding vector(64) NOT NULL);

-- 10,000 random 64-number vectors, centered on zero (harder for an index than real text).
INSERT INTO recall_demo (embedding)
SELECT (SELECT array_agg(random() - 0.5)::vector(64) FROM generate_series(1, 64) WHERE g > 0)
FROM generate_series(1, 10000) AS g;
CREATE INDEX recall_demo_hnsw ON recall_demo USING hnsw (embedding vector_cosine_ops);
ANALYZE recall_demo;

-- 5 random questions.
CREATE TEMP TABLE questions AS
SELECT q, (SELECT array_agg(random() - 0.5)::vector(64) FROM generate_series(1, 64) WHERE q > 0) AS v
FROM generate_series(1, 5) AS q;

-- 1. The truth: the exact top 10 for each question, with index scans switched off.
BEGIN;
SET LOCAL enable_indexscan = off;
CREATE TEMP TABLE exact_top AS
SELECT q.q, t.id FROM questions q
CROSS JOIN LATERAL (SELECT id FROM recall_demo ORDER BY embedding <=> q.v LIMIT 10) AS t;
COMMIT;

-- 2. The index's top 10 at three candidate-list sizes. Recall = matches / 50.
SET hnsw.ef_search = 10;
SELECT 10 AS ef_search, round(count(*) / 50.0, 2) AS recall_at_10
FROM questions q
CROSS JOIN LATERAL (SELECT id FROM recall_demo ORDER BY embedding <=> q.v LIMIT 10) AS a
JOIN exact_top e ON e.q = q.q AND e.id = a.id;

SET hnsw.ef_search = 40;   -- the default
SELECT 40 AS ef_search, round(count(*) / 50.0, 2) AS recall_at_10
FROM questions q
CROSS JOIN LATERAL (SELECT id FROM recall_demo ORDER BY embedding <=> q.v LIMIT 10) AS a
JOIN exact_top e ON e.q = q.q AND e.id = a.id;

SET hnsw.ef_search = 200;
SELECT 200 AS ef_search, round(count(*) / 50.0, 2) AS recall_at_10
FROM questions q
CROSS JOIN LATERAL (SELECT id FROM recall_demo ORDER BY embedding <=> q.v LIMIT 10) AS a
JOIN exact_top e ON e.q = q.q AND e.id = a.id;
RESET hnsw.ef_search;
