CREATE TABLE events (
  id BIGSERIAL PRIMARY KEY,
  organizer_id BIGINT NOT NULL REFERENCES organizers(id),
  venue_id BIGINT NOT NULL REFERENCES venues(id),
  title TEXT NOT NULL,
  slug TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'concert',
  starts_at TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'on_sale'
);
