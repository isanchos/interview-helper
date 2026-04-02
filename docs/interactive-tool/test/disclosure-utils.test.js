const test = require('node:test');
const assert = require('node:assert/strict');

const { getDisclosureIcon } = require('../src/disclosure-utils.js');

test('getDisclosureIcon returns collapsed icon by default', () => {
  assert.equal(getDisclosureIcon(false), '▸');
});

test('getDisclosureIcon returns expanded icon when open', () => {
  assert.equal(getDisclosureIcon(true), '▾');
});
