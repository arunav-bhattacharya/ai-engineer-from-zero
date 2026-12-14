-- The tables of helper/fakedata.py on Postgres, plus the policy chunks with a pgvector column.
CREATE EXTENSION IF NOT EXISTS vector;
DROP TABLE IF EXISTS payments, payment_requests, bills, users, policy_chunks;
CREATE TABLE users (user_id TEXT PRIMARY KEY, name TEXT NOT NULL, card_last4 TEXT NOT NULL);
CREATE TABLE bills (bill_id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users, payee TEXT NOT NULL,
                    amount_due_cents INTEGER NOT NULL, due_date DATE NOT NULL, status TEXT NOT NULL);
CREATE TABLE payment_requests (request_id TEXT PRIMARY KEY, user_id TEXT NOT NULL, bill_id TEXT NOT NULL,
                    amount_cents INTEGER NOT NULL, pay_date DATE NOT NULL, status TEXT NOT NULL,
                    expires_at DOUBLE PRECISION NOT NULL, decided_by TEXT);
CREATE TABLE payments (payment_id TEXT PRIMARY KEY, request_id TEXT, user_id TEXT NOT NULL,
                    bill_id TEXT NOT NULL, amount_cents INTEGER NOT NULL, pay_date DATE NOT NULL,
                    status TEXT NOT NULL, idem_key TEXT UNIQUE);
CREATE TABLE policy_chunks (id TEXT PRIMARY KEY, text TEXT NOT NULL, embedding vector(256) NOT NULL);
