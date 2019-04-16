CREATE TABLE checkins (
  id BIGSERIAL PRIMARY KEY,
  attendee_id BIGINT NOT NULL REFERENCES attendees(id),
  scanned_at TIMESTAMPTZ,
  gate TEXT
);
