(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory();
    return;
  }
  root.InterviewToolQuestionSelection = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {

  function selectQuestions(block, options) {
    const rng = options?.rng ?? Math.random.bind(Math);
    const pool = dedupeQuestions(block.questions ?? []);
    const target = typeof block.sessionQuestionCount === 'number'
      ? Math.min(block.sessionQuestionCount, pool.length)
      : pool.length;
    const sampled = partialShuffle(pool, target, rng);
    return sortByGroupThenComplexity(sampled);
  }

  function dedupeQuestions(questions) {
    const seen = new Set();
    const unique = [];

    for (const question of questions) {
      const key = buildQuestionKey(question);
      if (seen.has(key)) continue;
      seen.add(key);
      unique.push(question);
    }

    return unique;
  }

  function buildQuestionKey(question) {
    const normalizedQuestion = String(question?.question ?? '')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, ' ');

    if (normalizedQuestion) {
      return `question:${normalizedQuestion}`;
    }

    return `id:${String(question?.id ?? '')}`;
  }

  function partialShuffle(pool, count, rng) {
    const copy = [...pool];
    for (let i = 0; i < count; i += 1) {
      const j = i + Math.floor(rng() * (copy.length - i));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy.slice(0, count);
  }

  function sortByGroupThenComplexity(questions) {
    // Derive first-seen guide position for each group using minimum sourceOrder
    const groupFirstSource = new Map();
    for (const q of questions) {
      if (q.group != null) {
        const current = groupFirstSource.get(q.group) ?? Infinity;
        groupFirstSource.set(q.group, Math.min(current, q.sourceOrder ?? Infinity));
      }
    }

    return [...questions].sort((a, b) => {
      const aGO = a.group != null ? (groupFirstSource.get(a.group) ?? Infinity) : Infinity;
      const bGO = b.group != null ? (groupFirstSource.get(b.group) ?? Infinity) : Infinity;
      if (aGO !== bGO) return aGO - bGO;

      const aC = a.complexity ?? Infinity;
      const bC = b.complexity ?? Infinity;
      if (aC !== bC) return aC - bC;

      return (a.sourceOrder ?? 0) - (b.sourceOrder ?? 0);
    });
  }

  return { selectQuestions };
});
