(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory();
    return;
  }

  root.InterviewToolAreaLabels = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const AREA_LABELS = {
    'architecture-design': 'Software architecture and Design',
    'api-design': 'API Design approaches',
    'data-storages': 'Data storages',
    testing: 'Testing',
    'java-core': 'Java Core',
    'software-dev-processes': 'Software development processes',
    'frameworks-spring': 'Frameworks',
    infrastructure: 'Infrastructure',
    cicd: 'CI/CD',
    'modern-vcs': 'Modern VCS',
    ai: 'AI & Tooling',
  };

  function getRunnerAreaLabel(step, data) {
    if (!step || !data) {
      return null;
    }

    if (step.phaseType === 'technical') {
      return AREA_LABELS[data.block?.id] ?? null;
    }

    if (step.phaseType === 'practical') {
      return AREA_LABELS[data.item?.primaryArea] ?? null;
    }

    return null;
  }

  return {
    AREA_LABELS,
    getRunnerAreaLabel,
  };
});
