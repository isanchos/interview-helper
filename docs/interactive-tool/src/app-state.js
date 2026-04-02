(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory();
    return;
  }

  root.InterviewToolAppState = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  function applyStartFieldChange(state, binding, value) {
    if (binding === 'start-candidate') {
      state.startForm.candidateName = value;
      return { shouldRender: false };
    }

    if (binding === 'start-interviewer') {
      state.startForm.interviewerName = value;
      return { shouldRender: false };
    }

    if (binding === 'start-level') {
      state.startForm.level = value;
      return { shouldRender: true };
    }

    return { shouldRender: false };
  }

  function resetForNewSession(state) {
    state.view = 'start';
    state.session = null;
    state.runnerSteps = [];
    state.currentStepIndex = 0;
    state.summaryExpandedAreaId = null;
    state.feedbackExpandedAreaId = null;
    state.saveStatus = null;
    state.feedbackDetail = null;
    state.startForm.candidateName = '';
    state.startForm.interviewerName = '';
  }

  function beginRunnerSession(state, session, buildInterviewSteps) {
    state.session = session;
    state.runnerSteps = buildInterviewSteps(session.guide);
    state.currentStepIndex = 0;
    state.saveStatus = null;
    state.view = 'runner';
  }

  function buildRunnerNavigation(state, findResponseByStep) {
    const byPhase = new Map();

    state.runnerSteps.forEach((step, index) => {
      if (!byPhase.has(step.phaseId)) {
        byPhase.set(step.phaseId, {
          title: step.phaseTitle,
          total: 0,
          completed: 0,
          firstStepIndex: index,
          active: false,
        });
      }

      const phase = byPhase.get(step.phaseId);
      phase.total += 1;
      if (index === state.currentStepIndex) {
        phase.active = true;
      }

      const response = findResponseByStep(step);
      if (!response || response.status === 'completed') {
        phase.completed += 1;
      }
    });

    const activeStep = state.runnerSteps[state.currentStepIndex] ?? null;
    const activeBlockSteps = activeStep?.phaseType === 'technical'
      ? state.runnerSteps
          .map((step, index) => ({ ...step, stepIndex: index }))
          .filter((step) => step.phaseType === 'technical' && step.blockId === activeStep.blockId)
      : [];

    return {
      phaseSummaries: [...byPhase.values()],
      activePhase: [...byPhase.values()].find((phase) => phase.active) ?? null,
      activeBlockSteps,
    };
  }

  function toggleSummaryArea(state, areaId) {
    state.summaryExpandedAreaId = state.summaryExpandedAreaId === areaId ? null : areaId;
  }

  function toggleFeedbackArea(state, areaId) {
    state.feedbackExpandedAreaId = state.feedbackExpandedAreaId === areaId ? null : areaId;
  }

  return {
    applyStartFieldChange,
    beginRunnerSession,
    buildRunnerNavigation,
    resetForNewSession,
    toggleSummaryArea,
    toggleFeedbackArea,
  };
});
