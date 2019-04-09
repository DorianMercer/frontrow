CREATE TABLE holds (
  id BIGSERIAL PRIMARY KEY,
  tier_id BIGINT NOT NULL REFERENCES ticket_tiers(id),
  seat_id BIGINT REFERENCES seats(id),
  session TEXT NOT NULL,
  expires_at TIMESTAMPTZ
);
