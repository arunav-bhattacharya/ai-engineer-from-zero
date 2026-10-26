-- w05/oracle_index.sql
-- Oracle vector indexes on 2,000 random fake vectors, and the vector pool trap.
-- Needs: make oracle. Run: docker compose exec -T oracle sqlplus -s course/course@FREEPDB1 < w05/oracle_index.sql
-- Written from the Oracle 26ai docs; plans vary by release.
SET LINESIZE 150
SET PAGESIZE 100

DROP TABLE IF EXISTS toy_many;
CREATE TABLE toy_many (
  id        NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  embedding VECTOR(3, FLOAT32) NOT NULL
);
INSERT INTO toy_many (embedding)
SELECT TO_VECTOR('[' || TO_CHAR(DBMS_RANDOM.VALUE, 'FM0.0000') || ','
                     || TO_CHAR(DBMS_RANDOM.VALUE, 'FM0.0000') || ','
                     || TO_CHAR(DBMS_RANDOM.VALUE, 'FM0.0000') || ']')
FROM dual CONNECT BY LEVEL <= 2000;
COMMIT;

-- 1. HNSW lives in the vector pool. VECTOR_MEMORY_SIZE is 0 by default,
--    so on a fresh database expect ORA-51962 (the vector memory area is out of space).
CREATE VECTOR INDEX toy_many_hnsw ON toy_many (embedding)
  ORGANIZATION INMEMORY NEIGHBOR GRAPH
  DISTANCE COSINE
  WITH TARGET ACCURACY 90;

-- 2. IVF keeps its partitions on disk, so it builds without the vector pool.
CREATE VECTOR INDEX toy_many_ivf ON toy_many (embedding)
  ORGANIZATION NEIGHBOR PARTITIONS
  DISTANCE COSINE
  WITH TARGET ACCURACY 90;

-- 3. An approximate query with the SAME metric as the index. Read its plan:
--    IVF use shows up as tables named VECTOR$...$IVF_FLAT_CENTROIDS (HNSW use as VECTOR INDEX HNSW SCAN).
EXPLAIN PLAN FOR
SELECT id FROM toy_many
ORDER BY VECTOR_DISTANCE(embedding, TO_VECTOR('[0.8, 0.3, 0.0]'), COSINE)
FETCH APPROX FIRST 5 ROWS ONLY WITH TARGET ACCURACY 90;
SELECT plan_table_output FROM TABLE(DBMS_XPLAN.DISPLAY(format => 'BASIC'));
