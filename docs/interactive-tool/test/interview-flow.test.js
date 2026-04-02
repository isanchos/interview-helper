const test = require('node:test');
const assert = require('node:assert/strict');

const { buildInterviewSteps } = require('../src/interview-flow.js');

test('buildInterviewSteps flattens the guide into runner steps in phase order', () => {
  const guide = {
    phases: [
      {
        id: 'phase-1',
        type: 'ice_breakers',
        title: 'Opening',
        items: [{ id: 'icebreaker-1', question: 'Intro?' }],
      },
      {
        id: 'phase-2',
        type: 'technical',
        title: 'Technical',
        blocks: [
          {
            id: 'java-core',
            title: 'Java Core',
            questions: [{ id: 'java-core-q1', question: 'Explain JMM' }],
          },
        ],
      },
      {
        id: 'phase-3',
        type: 'practical',
        title: 'Practical',
        items: [{ id: 'practical-1', title: 'Debug race condition' }],
      },
      {
        id: 'phase-4',
        type: 'behavioral',
        title: 'Behavioral',
        items: [{ id: 'behavioral-1', question: 'Conflict?' }],
      },
      {
        id: 'phase-5',
        type: 'wrap_up',
        title: 'Wrap-up',
        items: [{ id: 'wrap-up-1', content: 'Candidate questions' }],
      },
    ],
  };

  const steps = buildInterviewSteps(guide);

  assert.deepEqual(
    steps.map((step) => [step.phaseType, step.itemId]),
    [
      ['ice_breakers', 'icebreaker-1'],
      ['technical', 'java-core-q1'],
      ['practical', 'practical-1'],
      ['behavioral', 'behavioral-1'],
      ['wrap_up', 'wrap-up-1'],
    ]
  );
  assert.equal(steps[1].blockTitle, 'Java Core');
});
