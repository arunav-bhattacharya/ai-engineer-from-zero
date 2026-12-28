-- w05/oracle_vectors.sql
-- Oracle AI Vector Search (Oracle AI Database 26ai Free): the same toy search as pgvector_toy.sql.
-- Start Oracle first with: make oracle   (the first start takes a minute or two)
-- Run: docker compose exec -T oracle sqlplus -s course/course@FREEPDB1 < w05/oracle_vectors.sql
-- Written from the Oracle 26ai docs; check the AI Vector Search User's Guide for your release.
SET LINESIZE 120
SET PAGESIZE 50
COLUMN name FORMAT A16

DROP TABLE IF EXISTS toy_offers;

-- 1. A VECTOR column: exactly 3 numbers stored as FLOAT32. A real table uses VECTOR(768, FLOAT32).
CREATE TABLE toy_offers (
  id        NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name      VARCHAR2(200)  NOT NULL,
  region    VARCHAR2(50)   NOT NULL,
  content   VARCHAR2(4000) NOT NULL,
  embedding VECTOR(3, FLOAT32) NOT NULL
);

INSERT INTO toy_offers (name, region, content, embedding)
  VALUES ('Wooden ladder', 'north', 'Light ladder with ten steps, used.', '[0.9, 0.1, 0.0]');
INSERT INTO toy_offers (name, region, content, embedding)
  VALUES ('Apple press', 'north', 'Old press for apple juice.', '[0.1, 0.9, 0.1]');
INSERT INTO toy_offers (name, region, content, embedding)
  VALUES ('Garden chair', 'south', 'Folding chair, painted green.', '[0.0, 0.2, 0.9]');
COMMIT;

-- 2. Exact search plus a normal relational filter, in one statement.
--    VECTOR_DISTANCE returns a DISTANCE (smaller = closer). COSINE is also the default metric.
SELECT name,
       TO_CHAR(VECTOR_DISTANCE(embedding, TO_VECTOR('[0.8, 0.3, 0.0]'), COSINE), 'FM0.000') AS cosine_distance
FROM toy_offers
WHERE region = 'north'
ORDER BY VECTOR_DISTANCE(embedding, TO_VECTOR('[0.8, 0.3, 0.0]'), COSINE)
FETCH FIRST 2 ROWS ONLY;

-- 3. Break it on purpose: a vector from "another model" has 4 numbers, not 3.
--    Expect ORA-51803: the dimension count must match the column definition.
INSERT INTO toy_offers (name, region, content, embedding)
  VALUES ('Wrong model', 'north', 'Embedded by a different model.', '[0.1, 0.2, 0.3, 0.4]');
ROLLBACK;
