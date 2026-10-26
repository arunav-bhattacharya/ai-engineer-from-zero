-- w05/oracle_vectors.sql
-- Oracle AI Vector Search (Oracle AI Database 26ai Free): the same toy search as pgvector_toy.sql.
-- Start Oracle first with: make oracle   (the first start takes a minute or two)
-- Run: docker compose exec -T oracle sqlplus -s course/course@FREEPDB1 < w05/oracle_vectors.sql
-- Written from the Oracle 26ai docs; check the AI Vector Search User's Guide for your release.
SET LINESIZE 120
SET PAGESIZE 50
COLUMN source FORMAT A16

DROP TABLE IF EXISTS toy_chunks;

-- 1. A VECTOR column: exactly 3 numbers stored as FLOAT32. A real table uses VECTOR(768, FLOAT32).
CREATE TABLE toy_chunks (
  id        NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  source    VARCHAR2(200)  NOT NULL,
  product   VARCHAR2(50)   NOT NULL,
  content   VARCHAR2(4000) NOT NULL,
  embedding VECTOR(3, FLOAT32) NOT NULL
);

INSERT INTO toy_chunks (source, product, content, embedding)
  VALUES ('autopay.md', 'autopay', 'AutoPay runs 2 days before the due date.', '[0.9, 0.1, 0.0]');
INSERT INTO toy_chunks (source, product, content, embedding)
  VALUES ('late-fees.md', 'fees', 'The late fee is $30.', '[0.1, 0.9, 0.1]');
INSERT INTO toy_chunks (source, product, content, embedding)
  VALUES ('security.md', 'security', 'We never ask for your PIN.', '[0.0, 0.2, 0.9]');
COMMIT;

-- 2. Exact search plus a normal relational filter, in one statement.
--    VECTOR_DISTANCE returns a DISTANCE (smaller = closer). COSINE is also the default metric.
SELECT source,
       TO_CHAR(VECTOR_DISTANCE(embedding, TO_VECTOR('[0.8, 0.3, 0.0]'), COSINE), 'FM0.000') AS cosine_distance
FROM toy_chunks
WHERE product IN ('autopay', 'fees')
ORDER BY VECTOR_DISTANCE(embedding, TO_VECTOR('[0.8, 0.3, 0.0]'), COSINE)
FETCH FIRST 2 ROWS ONLY;

-- 3. Break it on purpose: a vector from "another model" has 4 numbers, not 3.
--    Expect ORA-51803: the dimension count must match the column definition.
INSERT INTO toy_chunks (source, product, content, embedding)
  VALUES ('wrong-model.md', 'fees', 'Embedded by a different model.', '[0.1, 0.2, 0.3, 0.4]');
ROLLBACK;
