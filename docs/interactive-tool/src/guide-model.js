const AREA_ALIASES = {
  'java core': 'java-core',
  'frameworks': 'frameworks-spring',
  'frameworks & spring': 'frameworks-spring',
  'software architecture': 'architecture-design',
  'software architecture & design': 'architecture-design',
  'software architecture and design': 'architecture-design',
  'api design': 'api-design',
  'api design approaches': 'api-design',
  'data storages': 'data-storages',
  'testing': 'testing',
  'software development processes': 'software-dev-processes',
  'sw development processes': 'software-dev-processes',
  'software dev processes': 'software-dev-processes',
  'infrastructure': 'infrastructure',
  'ci/cd': 'cicd',
  'modern vcs': 'modern-vcs',
  'ai basics & daily tools': 'ai',
  'ai-augmented development': 'ai',
  'ai-augmented engineering': 'ai',
  'ai-led team practices': 'ai',
  'ai governance & strategy': 'ai',
};

// Stable pre-expansion session question counts per level and area.
// Decoupled from live pool size so expanding questions never silently
// changes how many questions an interviewer is asked to cover.
const SESSION_QUESTION_COUNTS = {
  Junior: {
    'java-core': 6, 'frameworks-spring': 4, 'data-storages': 4,
    'architecture-design': 3, 'testing': 3, 'modern-vcs': 3,
    'api-design': 2, 'software-dev-processes': 2, 'ai': 3,
  },
  Middle: {
    'java-core': 5, 'frameworks-spring': 4, 'data-storages': 4,
    'architecture-design': 4, 'testing': 4, 'api-design': 3,
    'infrastructure': 3, 'software-dev-processes': 3, 'modern-vcs': 3,
    'cicd': 2, 'ai': 3,
  },
  Senior: {
    'java-core': 5, 'frameworks-spring': 4, 'architecture-design': 5,
    'api-design': 4, 'data-storages': 4, 'testing': 4,
    'software-dev-processes': 4, 'infrastructure': 3, 'modern-vcs': 1,
    'cicd': 1, 'ai': 3,
  },
  Lead: {
    'java-core': 4, 'frameworks-spring': 4, 'architecture-design': 5,
    'api-design': 4, 'data-storages': 4, 'testing': 4,
    'infrastructure': 4, 'cicd': 3, 'software-dev-processes': 4,
    'modern-vcs': 2, 'ai': 3,
  },
  Architect: {
    'architecture-design': 5, 'api-design': 4, 'data-storages': 4,
    'infrastructure': 4, 'cicd': 3, 'testing': 3,
    'software-dev-processes': 3, 'java-core': 1, 'frameworks-spring': 1,
    'modern-vcs': 1, 'ai': 3,
  },
};

function getSessionQuestionCount(level, areaId, fallback) {
  return SESSION_QUESTION_COUNTS[level]?.[areaId] ?? fallback;
}

function normalizeAreaId(label) {
  const key = String(label ?? '')
    .replace(/\*+/g, '')
    .replace(/\([^)]*\)/g, '')
    .trim()
    .toLowerCase();
  return AREA_ALIASES[key] ?? null;
}

function resolvePracticalTaskArea(practicalTaskMap, level, taskKey) {
  const areaId = practicalTaskMap?.[level]?.[taskKey] ?? null;
  if (!areaId) {
    throw new Error(`Missing practical task mapping for ${level}: ${taskKey}`);
  }

  return areaId;
}

module.exports = {
  AREA_ALIASES,
  normalizeAreaId,
  resolvePracticalTaskArea,
  getSessionQuestionCount,
};
