const fs = require('node:fs');
const path = require('node:path');

const { parseGuideMarkdown } = require('./guide-parser.js');

const GUIDE_FILE_TO_LEVEL = {
  '01-junior-guide.md': 'Junior',
  '02-middle-guide.md': 'Middle',
  '03-senior-guide.md': 'Senior',
  '04-lead-guide.md': 'Lead',
  '05-architect-guide.md': 'Architect',
};

function generateGuideFiles({ guidesDir, practicalTaskMapPath, outputDir }) {
  const practicalTaskMap = JSON.parse(fs.readFileSync(practicalTaskMapPath, 'utf8'));
  fs.mkdirSync(outputDir, { recursive: true });

  const generated = [];

  for (const [filename, level] of Object.entries(GUIDE_FILE_TO_LEVEL)) {
    const markdown = fs.readFileSync(path.join(guidesDir, filename), 'utf8');
    const guide = parseGuideMarkdown(markdown, {
      level,
      filename,
      practicalTaskMap,
    });

    const outputName = `${level.toLowerCase()}.json`;
    fs.writeFileSync(path.join(outputDir, outputName), JSON.stringify(guide, null, 2));
    generated.push(outputName);
  }

  return { generated };
}

module.exports = {
  generateGuideFiles,
};
