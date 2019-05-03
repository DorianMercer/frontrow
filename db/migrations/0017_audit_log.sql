CREATE TABLE audit_log (
  id BIGSERIAL PRIMARY KEY,
  event_id BIGINT,
  actor TEXT,
  action TEXT NOT NULL,
  at TIMESTAMPTZ NOT NULL DEFAULT now()
);
