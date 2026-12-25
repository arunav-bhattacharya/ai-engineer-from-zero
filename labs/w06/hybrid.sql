-- w06/hybrid.sql
-- Keyword search and vector search fused with RRF, in one Postgres query.
-- Start Postgres first with: make up   (the course image has pgvector)
-- Run: docker compose exec -T postgres psql -U course -d course < w06/hybrid.sql
-- Built-in ts_rank_cd is NOT BM25 (it uses no IDF). Safe to run again: it rebuilds its own demo table.
CREATE EXTENSION IF NOT EXISTS vector;
DROP TABLE IF EXISTS hybrid_demo;
CREATE TABLE hybrid_demo (
  id        text PRIMARY KEY,
  body      text NOT NULL,
  tsv       tsvector GENERATED ALWAYS AS (to_tsvector('english', body)) STORED,
  embedding vector(3)        -- 768 for nomic-embed-text; 3 keeps the demo readable
);
CREATE INDEX ON hybrid_demo USING gin (tsv);
INSERT INTO hybrid_demo (id, body, embedding) VALUES
  ('return-codes.md#1', 'R01 Insufficient funds. The account did not have enough money.', '[0.90,0.10,0.10]'),
  ('return-codes.md#2', 'R02 Account closed. Remove it and add a working account.',       '[0.88,0.12,0.10]'),
  ('return-codes.md#3', 'R03 No account found. Check the routing and account numbers.',   '[0.87,0.13,0.11]'),
  ('late-fees.md#1',    'The late fee is $30.',                                           '[0.10,0.90,0.20]');

-- The question "What does R03 mean?" and its (pretend) embedding.
WITH q AS (
  -- plainto_tsquery ANDs every word, so OR them: one missing word must not drop the chunk.
  SELECT replace(plainto_tsquery('english', 'What does R03 mean?')::text, '&', '|')::tsquery AS tsq,
         '[0.90,0.10,0.10]'::vector AS qvec
), kw AS (
  SELECT c.id, ROW_NUMBER() OVER (ORDER BY ts_rank_cd(c.tsv, q.tsq) DESC) AS rnk
  FROM hybrid_demo c, q WHERE c.tsv @@ q.tsq
  ORDER BY rnk LIMIT 20
), vec AS (
  SELECT c.id, ROW_NUMBER() OVER (ORDER BY c.embedding <=> q.qvec) AS rnk   -- <=> is cosine distance
  FROM hybrid_demo c, q
  ORDER BY rnk LIMIT 20
)
SELECT COALESCE(kw.id, vec.id) AS id, kw.rnk AS kw_rank, vec.rnk AS vec_rank,
       ROUND(COALESCE(1.0 / (60 + kw.rnk), 0) + COALESCE(1.0 / (60 + vec.rnk), 0), 4) AS rrf
FROM kw FULL OUTER JOIN vec ON kw.id = vec.id
ORDER BY rrf DESC
LIMIT 4;
