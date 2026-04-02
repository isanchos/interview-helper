const test = require('node:test');
const assert = require('node:assert/strict');

const {
  sanitizeCandidateStem,
  buildFeedbackFilename,
} = require('../src/filename-utils.js');

test('sanitizeCandidateStem lowercases spaces and removes invalid windows filename characters', () => {
  assert.equal(
    sanitizeCandidateStem('  John : Doe / Senior?  '),
    'john_doe_senior'
  );
});

test('sanitizeCandidateStem falls back to candidate for empty names', () => {
  assert.equal(sanitizeCandidateStem('   <>:"/\\|?*   '), 'candidate');
});

test('buildFeedbackFilename uses base format for first file', () => {
  assert.equal(
    buildFeedbackFilename('John Doe', '2026-03-30', []),
    'john_doe_2026-03-30.json'
  );
});

test('buildFeedbackFilename appends incrementing suffix for collisions', () => {
  assert.equal(
    buildFeedbackFilename('John Doe', '2026-03-30', [
      'john_doe_2026-03-30.json',
      'john_doe_2026-03-30_2.json',
    ]),
    'john_doe_2026-03-30_3.json'
  );
});
