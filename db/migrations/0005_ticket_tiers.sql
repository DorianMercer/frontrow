CREATE TABLE ticket_tiers (
  id BIGSERIAL PRIMARY KEY,
  event_id BIGINT NOT NULL REFERENCES events(id),
  name TEXT NOT NULL,
  price_cents BIGINT NOT NULL,
  quantity INT NOT NULL,
  sold INT NOT NULL DEFAULT 0
);
