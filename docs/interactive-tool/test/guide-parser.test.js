const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const { parseGuideMarkdown } = require('../src/guide-parser.js');

const projectRoot = path.resolve(__dirname, '..', '..');
const seniorGuidePath = path.join(projectRoot, 'interview-guides', '03-senior-guide.md');
const juniorGuidePath = path.join(projectRoot, 'interview-guides', '01-junior-guide.md');
const middleGuidePath = path.join(projectRoot, 'interview-guides', '02-middle-guide.md');
const leadGuidePath = path.join(projectRoot, 'interview-guides', '04-lead-guide.md');
const architectGuidePath = path.join(projectRoot, 'interview-guides', '05-architect-guide.md');
const practicalTaskMapPath = path.join(__dirname, '..', 'scripts', 'practical-task-map.json');

const juniorGuideMarkdown = fs.readFileSync(juniorGuidePath, 'utf8');
const middleGuideMarkdown = fs.readFileSync(middleGuidePath, 'utf8');
const leadGuideMarkdown = fs.readFileSync(leadGuidePath, 'utf8');
const architectGuideMarkdown = fs.readFileSync(architectGuidePath, 'utf8');
const seniorGuideMarkdown = fs.readFileSync(seniorGuidePath, 'utf8');
const practicalTaskMap = JSON.parse(fs.readFileSync(practicalTaskMapPath, 'utf8'));

test('parseGuideMarkdown extracts senior metadata and phase skeleton', () => {
  const guide = parseGuideMarkdown(seniorGuideMarkdown, {
    level: 'Senior',
    filename: '03-senior-guide.md',
    practicalTaskMap,
  });

  assert.equal(guide.title, 'Java Technical Interview Guide — Senior (TE08)');
  assert.equal(guide.level, 'Senior');
  assert.equal(guide.filename, '03-senior-guide.md');
  assert.equal(guide.duration, '1.25–1.5 hours');
  assert.deepEqual(
    guide.phases.map((phase) => phase.id),
    ['phase-1', 'phase-2', 'phase-3', 'phase-4', 'phase-5']
  );
});

test('parseGuideMarkdown extracts technical blocks and question structure', () => {
  const guide = parseGuideMarkdown(seniorGuideMarkdown, {
    level: 'Senior',
    filename: '03-senior-guide.md',
    practicalTaskMap,
  });

  const technicalPhase = guide.phases.find((phase) => phase.id === 'phase-2');
  const javaCore = technicalPhase.blocks.find((block) => block.id === 'java-core');

  assert.equal(javaCore.obligation, 'Mandatory');
  assert.equal(javaCore.expected, 'Good');
  assert.equal(javaCore.questions.length, 9);
  assert.equal(javaCore.questions[0].kind, 'technical_question');
  assert.match(javaCore.questions[0].question, /type erasure/i);
});

test('parseGuideMarkdown maps practical tasks to primary areas', () => {
  const guide = parseGuideMarkdown(seniorGuideMarkdown, {
    level: 'Senior',
    filename: '03-senior-guide.md',
    practicalTaskMap,
  });

  const practicalPhase = guide.phases.find((phase) => phase.id === 'phase-3');
  assert.equal(practicalPhase.items[0].title, 'REST API Design');
  assert.equal(practicalPhase.items[0].primaryArea, 'api-design');
  assert.equal(practicalPhase.items[1].primaryArea, 'java-core');
  assert.equal(practicalPhase.items[2].primaryArea, 'data-storages');
});

test('parseGuideMarkdown extracts assessment metadata for summary rendering', () => {
  const guide = parseGuideMarkdown(seniorGuideMarkdown, {
    level: 'Senior',
    filename: '03-senior-guide.md',
    practicalTaskMap,
  });

  assert.ok(guide.assessmentTemplate);
  assert.equal(guide.assessmentTemplate.recommendationOptions[0], 'Hire as Senior');
  assert.match(guide.assessmentTemplate.recommendationOptions[1], /^Hire as Middle/);
  assert.equal(guide.assessmentTemplate.recommendationOptions[2], 'No Hire');
  assert.equal(guide.assessmentTemplate.thresholdReference.minimumAverage, 4.5);
});

test('parseGuideMarkdown adds level-specific assessment fields for lead and architect', () => {
  const leadGuide = parseGuideMarkdown(leadGuideMarkdown, {
    level: 'Lead',
    filename: '04-lead-guide.md',
    practicalTaskMap,
  });
  const architectGuide = parseGuideMarkdown(architectGuideMarkdown, {
    level: 'Architect',
    filename: '05-architect-guide.md',
    practicalTaskMap,
  });

  assert.deepEqual(leadGuide.assessmentTemplate.levelSpecificScoreFields, ['leadershipSignals']);
  assert.deepEqual(leadGuide.assessmentTemplate.levelSpecificNoteFields, ['leadershipObservations']);
  assert.deepEqual(architectGuide.assessmentTemplate.levelSpecificScoreFields, [
    'tradeoffReasoning',
    'systemsThinkingAtScale',
    'stakeholderCommunication',
  ]);
  assert.deepEqual(architectGuide.assessmentTemplate.levelSpecificNoteFields, ['architecturalThinkingNotes']);
  assert.deepEqual(leadGuide.assessmentTemplate.hireDecisionOptions, ['Hire', 'No Hire', 'On Hold']);
});

test('parseGuideMarkdown handles junior formatting variants', () => {
  const guide = parseGuideMarkdown(juniorGuideMarkdown, {
    level: 'Junior',
    filename: '01-junior-guide.md',
    practicalTaskMap,
  });

  const technicalPhase = guide.phases.find((phase) => phase.id === 'phase-2');
  const javaCore = technicalPhase.blocks.find((block) => block.id === 'java-core');

  assert.equal(guide.duration, '60 minutes');
  assert.equal(guide.phases[0].items.length, 5);
  assert.ok(javaCore);
  assert.equal(javaCore.obligation, 'Mandatory');
  assert.equal(javaCore.questions.length, 12);
  assert.match(javaCore.questions[0].question, /primitive types/i);
  assert.equal(guide.phases.find((phase) => phase.id === 'phase-4').items.length, 4);
  assert.equal(guide.assessmentTemplate.recommendationOptions[0], 'Hire as Junior');
});

test('parseGuideMarkdown handles middle technical block metadata line format', () => {
  const guide = parseGuideMarkdown(middleGuideMarkdown, {
    level: 'Middle',
    filename: '02-middle-guide.md',
    practicalTaskMap,
  });

  const technicalPhase = guide.phases.find((phase) => phase.id === 'phase-2');
  const javaCore = technicalPhase.blocks.find((block) => block.id === 'java-core');

  assert.equal(guide.duration, '~78 min');
  assert.equal(javaCore.expected, 'Average');
  assert.equal(javaCore.timeBudget, '10 min');
  assert.ok(technicalPhase.blocks.length >= 10);
});

test('parseGuideMarkdown emits group, complexity, sourceOrder on technical questions', () => {
  const guide = parseGuideMarkdown(seniorGuideMarkdown, {
    level: 'Senior',
    filename: '03-senior-guide.md',
    practicalTaskMap,
  });
  const javaCore = guide.phases
    .find((p) => p.type === 'technical').blocks
    .find((b) => b.id === 'java-core');

  assert.equal(javaCore.questions[0].group, 'generics');
  assert.equal(javaCore.questions[0].complexity, 3);
  assert.equal(javaCore.questions[0].sourceOrder, 1);

  assert.equal(javaCore.questions[1].group, 'language-features');
  assert.equal(javaCore.questions[1].complexity, 3);
  assert.equal(javaCore.questions[1].sourceOrder, 2);
});

test('parseGuideMarkdown emits stable sessionQuestionCount on each block', () => {
  const guide = parseGuideMarkdown(seniorGuideMarkdown, {
    level: 'Senior',
    filename: '03-senior-guide.md',
    practicalTaskMap,
  });
  const javaCore = guide.phases
    .find((p) => p.type === 'technical').blocks
    .find((b) => b.id === 'java-core');

  assert.equal(javaCore.sessionQuestionCount, 5);
  assert.equal(typeof javaCore.sessionQuestionCount, 'number');
});

test('parseGuideMarkdown parses hyphenated group values', () => {
  // IMPORTANT: <!-- meta --> must be on the line directly before **Q1: (no blank line)
  const md = [
    '# Test',
    '**Duration:** 1h',
    '',
    '## Phase 1 — Ice-breakers',
    '',
    '## Phase 2 — Technical',
    '',
    '### 2.1 Java Core [Mandatory | Expected: Good | 10 min]',
    '',
    '<!-- meta group:thread-safety complexity:3 -->',
    '**Q1: What is thread safety?**',
    '',
    '**Model Answer:** Shared state accessed safely.',
    '',
    '**Follow-up 1:** What are common synchronisation strategies?',
    '**Follow-up 2:** How does volatile differ from synchronized?',
    '',
    '**✅ Strong signals:** Names specific strategies.',
    '**⚠️ Weak signals:** Cannot explain visibility.',
    '',
  ].join('\n');

  const guide = parseGuideMarkdown(md, { level: 'Senior', filename: 'test.md', practicalTaskMap: {} });
  const q = guide.phases.find((p) => p.type === 'technical').blocks[0].questions[0];
  assert.equal(q.group, 'thread-safety');
  assert.equal(q.complexity, 3);
});
