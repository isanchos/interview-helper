(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) {
    const { selectQuestions } = require('./question-selection.js');
    module.exports = factory({ selectQuestions });
    return;
  }

  root.InterviewToolSessionModel = factory({
    selectQuestions: root.InterviewToolQuestionSelection.selectQuestions,
  });
})(typeof globalThis !== 'undefined' ? globalThis : this, function (deps) {
  const selectQuestions = deps.selectQuestions;

  function applySampling(guide) {
    return {
      ...guide,
      phases: (guide.phases ?? []).map((phase) => {
        if (phase.type !== 'technical') return phase;
        return {
          ...phase,
          blocks: phase.blocks.map((block) => ({
            ...block,
            questions: selectQuestions(block),
          })),
        };
      }),
    };
  }

  function buildGuidePreview(guide) {
    const technicalPhase = getPhase(guide, 'technical');
    const blocks = technicalPhase?.blocks ?? [];

    return {
      filename: guide.filename,
      duration: guide.duration,
      mandatoryBlocks: blocks.filter((block) => block.obligation === 'Mandatory').length,
      optionalBlocks: blocks.filter((block) => block.obligation !== 'Mandatory').length,
    };
  }

  function createDraftSession({ candidateName, interviewerName, guide, nowIso }) {
    const sampledGuide = applySampling(guide);
    const interviewDate = String(nowIso).slice(0, 10);
    const technicalPhase = getPhase(sampledGuide, 'technical');
    const practicalPhase = getPhase(sampledGuide, 'practical');
    const behavioralPhase = getPhase(sampledGuide, 'behavioral');
    const iceBreakerPhase = getPhase(sampledGuide, 'ice_breakers');

    const summary = {
      softSkills: {
        communication: null,
        problemSolving: null,
        cultureFit: null,
      },
      levelSpecificScores: buildLevelSpecificFields(sampledGuide.assessmentTemplate?.levelSpecificScoreFields),
      notes: {
        justification: '',
        strengths: '',
        redFlags: '',
      },
      levelSpecificNotes: buildLevelSpecificFields(sampledGuide.assessmentTemplate?.levelSpecificNoteFields),
      recommendation: sampledGuide.assessmentTemplate?.recommendationOptions?.[0] ?? '',
      hireDecision: 'On Hold',
    };

    return {
      candidateName,
      interviewerName,
      level: sampledGuide.level,
      guide: sampledGuide,
      interviewDate,
      startedAt: nowIso,
      currentView: 'start',
      currentPhaseIndex: 0,
      currentTechnicalBlockIndex: 0,
      currentTechnicalQuestionIndex: 0,
      responses: {
        icebreakers: (iceBreakerPhase?.items ?? []).map((item) => ({
          id: item.id,
          status: 'pending',
          comment: '',
        })),
        technical: Object.fromEntries(
          (technicalPhase?.blocks ?? []).flatMap((block) =>
            (block.questions ?? []).map((question) => [
              question.id,
              {
                status: 'pending',
                score: null,
                comment: '',
              },
            ])
          )
        ),
        practicalTasks: (practicalPhase?.items ?? []).map((item) => ({
          id: item.id,
          primaryArea: item.primaryArea,
          status: 'pending',
          score: null,
          comment: '',
        })),
        behavioralQuestions: (behavioralPhase?.items ?? []).map((item) => ({
          id: item.id,
          status: 'pending',
          comment: '',
        })),
      },
      summary,
    };
  }

  function buildFeedbackPayload(session, { completedAtIso, durationSeconds }) {
    const areaMap = new Map();

    for (const block of getPhase(session.guide, 'technical')?.blocks ?? []) {
      areaMap.set(block.id, {
        id: block.id,
        title: block.title,
        expected: block.expected || null,
        score: null,
        questions: [],
      });
    }

    for (const block of getPhase(session.guide, 'technical')?.blocks ?? []) {
      for (const question of block.questions ?? []) {
        const response = session.responses.technical[question.id] ?? { status: 'pending', score: null, comment: '' };
        const area = areaMap.get(block.id);

        area.questions.push({
          id: question.id,
          kind: 'technical_question',
          label: question.question,
          typeLabel: 'Technical question',
          status: response.status,
          score: response.score,
          comment: response.comment,
        });
      }
    }

    for (const taskResponse of session.responses.practicalTasks ?? []) {
      if (!areaMap.has(taskResponse.primaryArea)) {
        areaMap.set(taskResponse.primaryArea, {
          id: taskResponse.primaryArea,
          title: taskResponse.primaryArea,
          expected: null,
          score: null,
          questions: [],
        });
      }

      areaMap.get(taskResponse.primaryArea).questions.push({
        id: taskResponse.id,
        kind: 'practical_task',
        label: resolvePracticalTaskTitle(session.guide, taskResponse.id),
        typeLabel: 'Practical task',
        status: taskResponse.status,
        score: taskResponse.score,
        comment: taskResponse.comment,
      });
    }

    const areas = [...areaMap.values()].map((area) => ({
      ...area,
      score: roundAreaScore(area.questions),
    }));

    return {
      candidateName: session.candidateName,
      interviewerName: session.interviewerName,
      level: session.level,
      interviewDate: session.interviewDate,
      startedAt: session.startedAt,
      completedAt: completedAtIso,
      durationSeconds,
      areas,
      responses: {
        icebreakers: session.responses.icebreakers,
        practicalTasks: session.responses.practicalTasks,
        behavioralQuestions: session.responses.behavioralQuestions,
      },
      softSkills: session.summary.softSkills,
      levelSpecificScores: session.summary.levelSpecificScores,
      recommendation: session.summary.recommendation,
      hireDecision: session.summary.hireDecision,
      notes: session.summary.notes,
      levelSpecificNotes: session.summary.levelSpecificNotes,
    };
  }

  function roundAreaScore(items) {
    const completedScores = items
      .filter((item) => item.status === 'completed' && typeof item.score === 'number')
      .map((item) => item.score);

    if (completedScores.length === 0) {
      return null;
    }

    const average = completedScores.reduce((sum, score) => sum + score, 0) / completedScores.length;
    return Math.round(average * 10) / 10;
  }

  function buildLevelSpecificFields(fields) {
    return Object.fromEntries((fields ?? []).map((field) => [field, null]));
  }

  function resolvePracticalTaskTitle(guide, taskId) {
    const practicalPhase = getPhase(guide, 'practical');
    return (practicalPhase?.items ?? []).find((item) => item.id === taskId)?.title ?? taskId;
  }

  function getPhase(guide, type) {
    return (guide.phases ?? []).find((phase) => phase.type === type);
  }

  return {
    buildGuidePreview,
    createDraftSession,
    buildFeedbackPayload,
  };
});
