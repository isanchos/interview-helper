const path = require('node:path');

const { generateGuideFiles } = require('../src/guide-generator.js');

const toolRoot = path.resolve(__dirname, '..');
const projectRoot = path.resolve(toolRoot, '..');

const result = generateGuideFiles({
  guidesDir: path.join(projectRoot, 'interview-guides'),
  practicalTaskMapPath: path.join(toolRoot, 'scripts', 'practical-task-map.json'),
  outputDir: path.join(toolRoot, 'data'),
});

console.log(`Generated ${result.generated.length} guide files.`);
