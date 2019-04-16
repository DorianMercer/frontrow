'use strict';

// Repository for `attendees`.
function create(store, data) {
  return store.insert('attendees', {
    order_item_id: data.order_item_id,
    name: data.name,
    code: data.code,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('attendees', id);
}

function list(store) {
  return store.all('attendees');
}

function byOrderItem(store, orderItemId) {
  return store.find('attendees', (a) => a.order_item_id === orderItemId);
}

function byCode(store, code) {
  return store.findOne('attendees', (a) => a.code === code);
}

function update(store, id, patch) {
  return store.update('attendees', id, patch);
}

function remove(store, id) {
  return store.remove('attendees', id);
}

module.exports = { create, get, list, byOrderItem, byCode, update, remove };
