(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory();
    return;
  }

  root.InterviewToolFeedbackUtils = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  function filterFeedbackItems(items, filters) {
    const search = String(filters?.search ?? '').trim().toLowerCase();
    const level = filters?.level ?? 'all';
    const state = filters?.state ?? 'all';

    return (items ?? []).filter((item) => {
      if (level !== 'all' && item.level !== level) {
        return false;
      }

      if (state === 'valid' && item.malformed) {
        return false;
      }

      if (state === 'malformed' && !item.malformed) {
        return false;
      }

      if (!search) {
        return true;
      }

      const haystack = [item.filename, item.candidateName, item.interviewerName, item.level]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return haystack.includes(search);
    });
  }

  return {
    filterFeedbackItems,
  };
});
