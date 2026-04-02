const test = require('node:test');
const assert = require('node:assert/strict');

const { getRunnerAreaLabel } = require('../src/area-labels.js');

test('getRunnerAreaLabel returns matrix area label for technical blocks', () => {
  const label = getRunnerAreaLabel(
    { phaseType: 'technical' },
    {
      block: {
        id: 'architecture-design',
      },
    }
  );

  assert.equal(label, 'Software architecture and Design');
});

test('getRunnerAreaLabel returns matrix area label for practical tasks', () => {
  const label = getRunnerAreaLabel(
    { phaseType: 'practical' },
    {
      item: {
        primaryArea: 'cicd',
      },
    }
  );

  assert.equal(label, 'CI/CD');
});

test('getRunnerAreaLabel hides chip for non-area phases', () => {
  assert.equal(getRunnerAreaLabel({ phaseType: 'behavioral' }, { item: {} }), null);
  assert.equal(getRunnerAreaLabel({ phaseType: 'ice_breakers' }, { item: {} }), null);
  assert.equal(getRunnerAreaLabel({ phaseType: 'wrap_up' }, { item: {} }), null);
});
