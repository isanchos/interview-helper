(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory();
    return;
  }

  root.InterviewToolFlow = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  function buildInterviewSteps(guide) {
    const steps = [];

    for (const phase of guide.phases ?? []) {
      if (phase.type === 'technical') {
        for (const block of phase.blocks ?? []) {
          for (const question of block.questions ?? []) {
            steps.push({
              phaseId: phase.id,
              phaseTitle: phase.title,
              phaseType: phase.type,
              blockId: block.id,
              blockTitle: block.title,
              itemId: question.id,
              itemKind: 'technical_question',
            });
          }
        }
        continue;
      }

      for (const item of phase.items ?? []) {
        steps.push({
          phaseId: phase.id,
          phaseTitle: phase.title,
          phaseType: phase.type,
          blockId: null,
          blockTitle: null,
          itemId: item.id,
          itemKind: item.kind,
        });
      }
    }

    return steps;
  }

  return {
    buildInterviewSteps,
  };
});
