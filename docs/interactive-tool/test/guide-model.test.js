const test = require('node:test');
const assert = require('node:assert/strict');

const {
  normalizeAreaId,
  resolvePracticalTaskArea,
  getSessionQuestionCount,
} = require('../src/guide-model.js');

test('normalizeAreaId resolves known area aliases to canonical ids', () => {
  assert.equal(normalizeAreaId('Software Architecture & Design'), 'architecture-design');
  assert.equal(normalizeAreaId('Software architecture'), 'architecture-design');
  assert.equal(normalizeAreaId('SW Development Processes'), 'software-dev-processes');
  assert.equal(normalizeAreaId('CI/CD'), 'cicd');
});

test('normalizeAreaId returns null for unknown labels', () => {
  assert.equal(normalizeAreaId('Mystery Area'), null);
});

test('resolvePracticalTaskArea returns mapped area for level and task key', () => {
  const practicalTaskMap = {
    Senior: {
      'Concurrency Bug Fix': 'java-core',
    },
  };

  assert.equal(
    resolvePracticalTaskArea(practicalTaskMap, 'Senior', 'Concurrency Bug Fix'),
    'java-core'
  );
});

test('resolvePracticalTaskArea throws for unmapped tasks', () => {
  const practicalTaskMap = { Senior: {} };

  assert.throws(
    () => resolvePracticalTaskArea(practicalTaskMap, 'Senior', 'Unknown Task'),
    /Missing practical task mapping/
  );
});

test('getSessionQuestionCount returns stable pre-expansion count for known level-area', () => {
  assert.equal(getSessionQuestionCount('Senior', 'java-core', 99), 5);
  assert.equal(getSessionQuestionCount('Junior', 'java-core', 99), 6);
  assert.equal(getSessionQuestionCount('Lead', 'architecture-design', 99), 5);
});

test('getSessionQuestionCount returns 3 for AI block across all levels', () => {
  assert.equal(getSessionQuestionCount('Junior',    'ai', 99), 3);
  assert.equal(getSessionQuestionCount('Middle',    'ai', 99), 3);
  assert.equal(getSessionQuestionCount('Senior',    'ai', 99), 3);
  assert.equal(getSessionQuestionCount('Lead',      'ai', 99), 3);
  assert.equal(getSessionQuestionCount('Architect', 'ai', 99), 3);
});

test('getSessionQuestionCount falls back to provided value for unknown area', () => {
  assert.equal(getSessionQuestionCount('Senior', 'unknown', 7), 7);
});

test('SESSION_QUESTION_COUNTS is not exported from guide-model', () => {
  const model = require('../src/guide-model.js');
  assert.equal(model.SESSION_QUESTION_COUNTS, undefined);
});

test('normalizeAreaId resolves AI block titles across all levels', () => {
  assert.equal(normalizeAreaId('AI Basics & Daily Tools'),    'ai');
  assert.equal(normalizeAreaId('AI-Augmented Development'),   'ai');
  assert.equal(normalizeAreaId('AI-Augmented Engineering'),   'ai');
  assert.equal(normalizeAreaId('AI-Led Team Practices'),      'ai');
  assert.equal(normalizeAreaId('AI Governance & Strategy'),   'ai');
});
