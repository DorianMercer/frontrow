CREATE TABLE promo_codes (
  id BIGSERIAL PRIMARY KEY,
  event_id BIGINT NOT NULL REFERENCES events(id),
  code TEXT NOT NULL,
  kind TEXT NOT NULL DEFAULT 'percent',
  amount INT NOT NULL DEFAULT 0,
  max_redemptions INT,
  times_redeemed INT NOT NULL DEFAULT 0
);
