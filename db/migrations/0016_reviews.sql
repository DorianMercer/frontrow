CREATE TABLE reviews (
  id BIGSERIAL PRIMARY KEY,
  event_id BIGINT NOT NULL REFERENCES events(id),
  customer_id BIGINT NOT NULL REFERENCES customers(id),
  stars INT NOT NULL,
  body TEXT
);
