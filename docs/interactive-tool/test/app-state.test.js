const test = require('node:test');
const assert = require('node:assert/strict');

const {
  applyStartFieldChange,
  resetForNewSession,
  toggleSummaryArea,
  toggleFeedbackArea,
  beginRunnerSession,
  buildRunnerNavigation,
} = require('../src/app-state.js');

test('applyStartFieldChange updates candidate and interviewer without requesting rerender', () => {
  const state = {
    startForm: {
      candidateName: '',
      interviewerName: '',
      level: 'Senior',
    },
  };

  const candidateResult = applyStartFieldChange(state, 'start-candidate', 'Jane');
  const interviewerResult = applyStartFieldChange(state, 'start-interviewer', 'Alex');

  assert.equal(state.startForm.candidateName, 'Jane');
  assert.equal(state.startForm.interviewerName, 'Alex');
  assert.equal(candidateResult.shouldRender, false);
  assert.equal(interviewerResult.shouldRender, false);
});

test('applyStartFieldChange requests rerender when level changes', () => {
  const state = {
    startForm: {
      candidateName: 'Jane',
      interviewerName: 'Alex',
      level: 'Senior',
    },
  };

  const result = applyStartFieldChange(state, 'start-level', 'Lead');

  assert.equal(state.startForm.level, 'Lead');
  assert.equal(result.shouldRender, true);
});

test('resetForNewSession clears session runtime state and start form text fields', () => {
  const state = {
    view: 'summary',
    session: { candidateName: 'Jane' },
    runnerSteps: [{ itemId: 'java-core-q1' }],
    currentStepIndex: 4,
    summaryExpandedAreaId: 'java-core',
    saveStatus: { type: 'success', message: 'saved' },
    feedbackDetail: { filename: 'jane.json' },
    startForm: {
      candidateName: 'Jane',
      interviewerName: 'Alex',
      level: 'Senior',
    },
  };

  resetForNewSession(state);

  assert.equal(state.view, 'start');
  assert.equal(state.session, null);
  assert.deepEqual(state.runnerSteps, []);
  assert.equal(state.currentStepIndex, 0);
  assert.equal(state.summaryExpandedAreaId, null);
  assert.equal(state.saveStatus, null);
  assert.equal(state.feedbackDetail, null);
  assert.equal(state.startForm.candidateName, '');
  assert.equal(state.startForm.interviewerName, '');
  assert.equal(state.startForm.level, 'Senior');
});

test('toggleSummaryArea opens one area at a time and collapses on second click', () => {
  const state = {
    summaryExpandedAreaId: null,
  };

  toggleSummaryArea(state, 'java-core');
  assert.equal(state.summaryExpandedAreaId, 'java-core');

  toggleSummaryArea(state, 'testing');
  assert.equal(state.summaryExpandedAreaId, 'testing');

  toggleSummaryArea(state, 'testing');
  assert.equal(state.summaryExpandedAreaId, null);
});

test('toggleFeedbackArea opens one saved-feedback area at a time and collapses on second click', () => {
  const state = {
    feedbackExpandedAreaId: null,
  };

  toggleFeedbackArea(state, 'java-core');
  assert.equal(state.feedbackExpandedAreaId, 'java-core');

  toggleFeedbackArea(state, 'testing');
  assert.equal(state.feedbackExpandedAreaId, 'testing');

  toggleFeedbackArea(state, 'testing');
  assert.equal(state.feedbackExpandedAreaId, null);
});

test('beginRunnerSession derives runner steps from the sampled session guide only', () => {
  const state = {
    session: null,
    runnerSteps: [],
    currentStepIndex: 4,
    saveStatus: { type: 'success', message: 'old' },
    view: 'start',
  };
  const session = {
    guide: {
      phases: [
        {
          id: 'phase-2',
          type: 'technical',
          title: 'Technical',
          blocks: [
            {
              id: 'java-core',
              title: 'Java Core',
              questions: [{ id: 'java-core-q2', question: 'Only active question' }],
            },
          ],
        },
      ],
    },
  };
  const guidePayload = {
    phases: [
      {
        id: 'phase-2',
        type: 'technical',
        title: 'Technical',
        blocks: [
          {
            id: 'java-core',
            title: 'Java Core',
            questions: [
              { id: 'java-core-q1', question: 'Inactive pool question' },
              { id: 'java-core-q2', question: 'Only active question' },
            ],
          },
        ],
      },
    ],
  };

  beginRunnerSession(state, session, () => {
    const technicalBlock = guidePayload.phases[0].blocks[0];
    assert.equal(technicalBlock.questions.length, 2);
    return [{ itemId: session.guide.phases[0].blocks[0].questions[0].id }];
  });

  assert.equal(state.session, session);
  assert.deepEqual(state.runnerSteps, [{ itemId: 'java-core-q2' }]);
  assert.equal(state.currentStepIndex, 0);
  assert.equal(state.saveStatus, null);
  assert.equal(state.view, 'runner');
});

test('buildRunnerNavigation returns compact data for the active phase and block only', () => {
  const state = {
    runnerSteps: [
      { phaseId: 'phase-1', phaseTitle: 'Opening', phaseType: 'ice_breakers', itemId: 'ice-1', blockId: null },
      { phaseId: 'phase-2', phaseTitle: 'Technical', phaseType: 'technical', itemId: 'java-core-q1', blockId: 'java-core' },
      { phaseId: 'phase-2', phaseTitle: 'Technical', phaseType: 'technical', itemId: 'java-core-q2', blockId: 'java-core' },
      { phaseId: 'phase-2', phaseTitle: 'Technical', phaseType: 'technical', itemId: 'testing-q1', blockId: 'testing' },
      { phaseId: 'phase-3', phaseTitle: 'Practical', phaseType: 'practical', itemId: 'practical-1', blockId: null },
    ],
    currentStepIndex: 2,
  };

  const nav = buildRunnerNavigation(state, (step) => {
    if (step.itemId === 'ice-1' || step.itemId === 'java-core-q1') {
      return { status: 'completed' };
    }
    return { status: 'pending' };
  });

  assert.equal(nav.activePhase.title, 'Technical');
  assert.equal(nav.activePhase.completed, 1);
  assert.equal(nav.activePhase.total, 3);
  assert.deepEqual(
    nav.activeBlockSteps.map((item) => [item.itemId, item.stepIndex]),
    [
      ['java-core-q1', 1],
      ['java-core-q2', 2],
    ]
  );
});
