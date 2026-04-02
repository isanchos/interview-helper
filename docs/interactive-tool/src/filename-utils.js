function sanitizeCandidateStem(candidateName) {
  const sanitized = String(candidateName ?? '')
    .trim()
    .toLowerCase()
    .replace(/[\\/:*?"<>|]/g, '')
    .replace(/\s+/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_+|_+$/g, '');

  return sanitized || 'candidate';
}

function buildFeedbackFilename(candidateName, datePart, existingFilenames) {
  const stem = sanitizeCandidateStem(candidateName);
  const baseName = `${stem}_${datePart}`;
  const existing = new Set(existingFilenames || []);

  let filename = `${baseName}.json`;
  if (!existing.has(filename)) {
    return filename;
  }

  let counter = 2;
  while (existing.has(`${baseName}_${counter}.json`)) {
    counter += 1;
  }

  return `${baseName}_${counter}.json`;
}

module.exports = {
  sanitizeCandidateStem,
  buildFeedbackFilename,
};
