const test = require('node:test');
const assert = require('node:assert/strict');
const { selectQuestions } = require('../src/question-selection.js');

const pool4 = [
  { id: 'q1', group: 'collections', complexity: 1, sourceOrder: 1 },
  { id: 'q2', group: 'concurrency', complexity: 2, sourceOrder: 2 },
  { id: 'q3', group: 'collections', complexity: 3, sourceOrder: 3 },
  { id: 'q4', group: 'concurrency', complexity: 4, sourceOrder: 4 },
];

test('selectQuestions returns exactly sessionQuestionCount items', () => {
  const block = { sessionQuestionCount: 2, questions: pool4 };
  assert.equal(selectQuestions(block).length, 2);
});

test('selectQuestions returns all items when pool is smaller than count', () => {
  const block = { sessionQuestionCount: 10, questions: pool4 };
  assert.equal(selectQuestions(block).length, 4);
});

test('selectQuestions returns all items when sessionQuestionCount is undefined', () => {
  const block = { questions: pool4 };
  assert.equal(selectQuestions(block).length, 4);
});

test('selectQuestions selected items all come from the pool', () => {
  const block = { sessionQuestionCount: 2, questions: pool4 };
  const poolIds = new Set(pool4.map((q) => q.id));
  const selected = selectQuestions(block);
  assert.ok(selected.every((q) => poolIds.has(q.id)));
});

test('selectQuestions sorts by first-seen group order then complexity ascending', () => {
  // All 4 questions selected, rng always returns 0 → no effective shuffle
  // collections first seen at sourceOrder 1, concurrency at sourceOrder 2
  // Expected: q1(collections,1) q3(collections,3) q2(concurrency,2) q4(concurrency,4)
  const block = { sessionQuestionCount: 4, questions: pool4 };
  const selected = selectQuestions(block, { rng: () => 0 });
  assert.deepEqual(selected.map((q) => q.id), ['q1', 'q3', 'q2', 'q4']);
});

test('selectQuestions places null-group questions last in source order', () => {
  const block = {
    sessionQuestionCount: 3,
    questions: [
      { id: 'qa', group: null,         complexity: null, sourceOrder: 1 },
      { id: 'qb', group: 'primitives', complexity: 1,    sourceOrder: 2 },
      { id: 'qc', group: 'primitives', complexity: 2,    sourceOrder: 3 },
    ],
  };
  const selected = selectQuestions(block, { rng: () => 0 });
  assert.deepEqual(selected.map((q) => q.id), ['qb', 'qc', 'qa']);
});

test('selectQuestions produces different results with different rng sequences', () => {
  const block = { sessionQuestionCount: 2, questions: pool4 };
  const sel1 = selectQuestions(block, { rng: () => 0    }).map((q) => q.id).sort();
  const sel2 = selectQuestions(block, { rng: () => 0.99 }).map((q) => q.id).sort();
  assert.notDeepEqual(sel1, sel2);
});

test('selectQuestions does not return duplicate question text when the pool repeats an item', () => {
  const block = {
    sessionQuestionCount: 3,
    questions: [
      { id: 'q1', group: 'collections', complexity: 1, sourceOrder: 1, question: 'What is HashMap?' },
      { id: 'q1-copy', group: 'collections', complexity: 1, sourceOrder: 2, question: 'What is HashMap?' },
      { id: 'q2', group: 'collections', complexity: 2, sourceOrder: 3, question: 'What is LinkedHashMap?' },
      { id: 'q3', group: 'collections', complexity: 3, sourceOrder: 4, question: 'What is TreeMap?' },
    ],
  };

  const selected = selectQuestions(block, { rng: () => 0 });

  assert.equal(selected.length, 3);
  assert.deepEqual(
    selected.map((q) => q.question),
    ['What is HashMap?', 'What is LinkedHashMap?', 'What is TreeMap?']
  );
});
