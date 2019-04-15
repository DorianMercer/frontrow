CREATE TABLE order_items (
  id BIGSERIAL PRIMARY KEY,
  order_id BIGINT NOT NULL REFERENCES orders(id),
  tier_id BIGINT NOT NULL REFERENCES ticket_tiers(id),
  seat_id BIGINT REFERENCES seats(id),
  price_cents BIGINT NOT NULL
);
