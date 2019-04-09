CREATE TABLE attendees (
  id BIGSERIAL PRIMARY KEY,
  order_item_id BIGINT NOT NULL REFERENCES order_items(id),
  name TEXT,
  code TEXT NOT NULL UNIQUE
);
