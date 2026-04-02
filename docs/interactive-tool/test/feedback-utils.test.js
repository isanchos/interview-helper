const test = require('node:test');
const assert = require('node:assert/strict');

const { filterFeedbackItems } = require('../src/feedback-utils.js');

const items = [
  {
    filename: 'jane_doe_2026-03-30.json',
    candidateName: 'Jane Doe',
    interviewerName: 'Alex',
    level: 'Senior',
    malformed: false,
  },
  {
    filename: 'john_smith_2026-03-29.json',
    candidateName: 'John Smith',
    interviewerName: 'Mira',
    level: 'Junior',
    malformed: false,
  },
  {
    filename: 'broken.json',
    candidateName: null,
    interviewerName: null,
    level: null,
    malformed: true,
  },
];

test('filterFeedbackItems matches candidate, interviewer, and filename text', () => {
  const filtered = filterFeedbackItems(items, {
    search: 'alex',
    level: 'all',
    state: 'all',
  });

  assert.deepEqual(filtered.map((item) => item.filename), ['jane_doe_2026-03-30.json']);
});

test('filterFeedbackItems filters by level and malformed state', () => {
  const filtered = filterFeedbackItems(items, {
    search: '',
    level: 'Senior',
    state: 'valid',
  });

  assert.deepEqual(filtered.map((item) => item.filename), ['jane_doe_2026-03-30.json']);
});

test('filterFeedbackItems can show malformed items only', () => {
  const filtered = filterFeedbackItems(items, {
    search: '',
    level: 'all',
    state: 'malformed',
  });

  assert.deepEqual(filtered.map((item) => item.filename), ['broken.json']);
});
