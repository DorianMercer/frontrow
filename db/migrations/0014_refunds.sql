CREATE TABLE refunds (
  id BIGSERIAL PRIMARY KEY,
  order_id BIGINT NOT NULL REFERENCES orders(id),
  amount_cents BIGINT NOT NULL,
  reason TEXT,
  status TEXT NOT NULL DEFAULT 'refunded'
);
