(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory();
    return;
  }

  root.InterviewToolDisclosureUtils = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  function getDisclosureIcon(isOpen) {
    return isOpen ? '▾' : '▸';
  }

  return {
    getDisclosureIcon,
  };
});
