const test = require('node:test');
const assert = require('node:assert/strict');

const {
  buildGuidePreview,
  createDraftSession,
  buildFeedbackPayload,
} = require('../src/session-model.js');

const guide = {
  level: 'Senior',
  filename: '03-senior-guide.md',
  duration: '1.25–1.5 hours',
  assessmentTemplate: {
    recommendationOptions: ['Hire as Senior', 'Hire as Middle', 'No Hire'],
    thresholdReference: {
      minimumAverage: 4.5,
      minimumAreaScore: 4,
      notes: 'Use 4.5+ average as a strong hire signal.',
    },
    levelSpecificScoreFields: [],
    levelSpecificNoteFields: [],
  },
  phases: [
    {
      id: 'phase-1',
      type: 'ice_breakers',
      items: [{ id: 'icebreaker-1', question: 'Intro?' }],
    },
    {
      id: 'phase-2',
      type: 'technical',
      blocks: [
        {
          id: 'java-core',
          title: 'Java Core',
          obligation: 'Mandatory',
          expected: 'Good',
          questions: [
            { id: 'java-core-q1', question: 'Explain JMM', sourceOrder: 1 },
            { id: 'java-core-q2', question: 'Explain locks', sourceOrder: 2 },
          ],
        },
        {
          id: 'testing',
          title: 'Testing',
          obligation: 'Optional',
          expected: 'Average',
          questions: [{ id: 'testing-q1', question: 'Test pyramid?', sourceOrder: 1 }],
        },
      ],
    },
    {
      id: 'phase-3',
      type: 'practical',
      items: [
        {
          id: 'practical-1',
          title: 'Concurrency debugging',
          primaryArea: 'java-core',
        },
      ],
    },
    {
      id: 'phase-4',
      type: 'behavioral',
      items: [{ id: 'behavioral-1', question: 'Tell me about conflict' }],
    },
  ],
};

test('buildGuidePreview counts mandatory and optional technical blocks', () => {
  const preview = buildGuidePreview(guide);

  assert.deepEqual(preview, {
    filename: '03-senior-guide.md',
    duration: '1.25–1.5 hours',
    mandatoryBlocks: 1,
    optionalBlocks: 1,
  });
});

test('createDraftSession initializes response shells for all interactive items', () => {
  const session = createDraftSession({
    candidateName: 'Jane Doe',
    interviewerName: 'Interviewer',
    guide,
    nowIso: '2026-03-30T15:28:42.737Z',
  });

  assert.equal(session.candidateName, 'Jane Doe');
  assert.equal(session.level, 'Senior');
  assert.equal(session.responses.icebreakers[0].status, 'pending');
  assert.equal(session.responses.technical['java-core-q1'].score, null);
  assert.equal(session.responses.practicalTasks[0].status, 'pending');
  assert.equal(session.responses.behavioralQuestions[0].status, 'pending');
  assert.equal(session.summary.recommendation, 'Hire as Senior');
  assert.equal(session.summary.hireDecision, 'On Hold');
});

test('buildFeedbackPayload computes area scores from completed technical and practical answers only', () => {
  const session = createDraftSession({
    candidateName: 'Jane Doe',
    interviewerName: 'Interviewer',
    guide,
    nowIso: '2026-03-30T15:28:42.737Z',
  });

  session.responses.technical['java-core-q1'] = {
    status: 'completed',
    score: 6,
    comment: 'Excellent',
  };
  session.responses.technical['java-core-q2'] = {
    status: 'skipped',
    score: null,
    comment: '',
  };
  session.responses.technical['testing-q1'] = {
    status: 'needs_follow_up',
    score: 3,
    comment: 'Partial',
  };
  session.responses.practicalTasks[0] = {
    id: 'practical-1',
    primaryArea: 'java-core',
    status: 'completed',
    score: 4,
    comment: 'Correct but slow',
  };
  session.responses.behavioralQuestions[0] = {
    id: 'behavioral-1',
    status: 'completed',
    comment: 'Good ownership',
  };
  session.summary.softSkills.communication = 5;
  session.summary.softSkills.problemSolving = 4;
  session.summary.softSkills.cultureFit = 5;
  session.summary.recommendation = 'Hire as Senior';
  session.summary.hireDecision = 'Hire';
  session.summary.notes.justification = 'Strong fundamentals';

  const payload = buildFeedbackPayload(session, {
    completedAtIso: '2026-03-30T16:28:42.737Z',
    durationSeconds: 3600,
  });

  assert.equal(payload.areas.find((area) => area.id === 'java-core').score, 5);
  assert.equal(payload.areas.find((area) => area.id === 'testing').score, null);
  assert.equal(payload.areas.find((area) => area.id === 'java-core').questions[0].label, 'Explain JMM');
  assert.equal(payload.areas.find((area) => area.id === 'java-core').questions[0].typeLabel, 'Technical question');
  assert.equal(payload.areas.find((area) => area.id === 'java-core').questions[2].label, 'Concurrency debugging');
  assert.equal(payload.areas.find((area) => area.id === 'java-core').questions[2].typeLabel, 'Practical task');
  assert.equal(payload.responses.behavioralQuestions[0].comment, 'Good ownership');
  assert.equal(payload.softSkills.communication, 5);
  assert.equal(payload.recommendation, 'Hire as Senior');
  assert.equal(payload.hireDecision, 'Hire');
});

test('createDraftSession stores only sampled questions in the session guide', () => {
  const guideWithLargePool = {
    level: 'Senior',
    filename: 'test.md',
    duration: '1h',
    assessmentTemplate: {
      recommendationOptions: ['Hire as Senior'],
      thresholdReference: { minimumAverage: null, minimumAreaScore: null, notes: '' },
      levelSpecificScoreFields: [],
      levelSpecificNoteFields: [],
    },
    phases: [
      {
        id: 'phase-2',
        type: 'technical',
        blocks: [
          {
            id: 'java-core',
            title: 'Java Core',
            obligation: 'Mandatory',
            expected: 'Good',
            sessionQuestionCount: 1,
            questions: [
              { id: 'java-core-q1', kind: 'technical_question', group: 'primitives', complexity: 1, sourceOrder: 1, question: 'Q1', modelAnswer: '', followUps: [], strongSignals: [], weakSignals: [] },
              { id: 'java-core-q2', kind: 'technical_question', group: 'primitives', complexity: 2, sourceOrder: 2, question: 'Q2', modelAnswer: '', followUps: [], strongSignals: [], weakSignals: [] },
              { id: 'java-core-q3', kind: 'technical_question', group: 'primitives', complexity: 3, sourceOrder: 3, question: 'Q3', modelAnswer: '', followUps: [], strongSignals: [], weakSignals: [] },
            ],
          },
        ],
      },
    ],
  };

  const session = createDraftSession({
    candidateName: 'Test',
    interviewerName: 'I',
    guide: guideWithLargePool,
    nowIso: '2026-01-01T00:00:00Z',
  });

  const techPhase = session.guide.phases.find((p) => p.type === 'technical');
  const javaCore = techPhase.blocks.find((b) => b.id === 'java-core');

  assert.equal(javaCore.questions.length, 1);
  assert.equal(Object.keys(session.responses.technical).length, 1);
  const sampledId = javaCore.questions[0].id;
  assert.ok(['java-core-q1', 'java-core-q2', 'java-core-q3'].includes(sampledId));
});
