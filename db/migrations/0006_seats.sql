CREATE TABLE seats (
  id BIGSERIAL PRIMARY KEY,
  venue_id BIGINT NOT NULL REFERENCES venues(id),
  section TEXT NOT NULL,
  seat_row TEXT NOT NULL,
  number INT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open'
);
