const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');

const { generateGuideFiles } = require('../src/guide-generator.js');

test('generateGuideFiles writes one json file per guide level', () => {
  const outputDir = fs.mkdtempSync(path.join(os.tmpdir(), 'guide-data-'));
  const projectRoot = path.resolve(__dirname, '..', '..');

  const result = generateGuideFiles({
    guidesDir: path.join(projectRoot, 'interview-guides'),
    practicalTaskMapPath: path.join(__dirname, '..', 'scripts', 'practical-task-map.json'),
    outputDir,
  });

  assert.equal(result.generated.length, 5);

  const expectedFiles = ['junior.json', 'middle.json', 'senior.json', 'lead.json', 'architect.json'];
  for (const file of expectedFiles) {
    assert.ok(fs.existsSync(path.join(outputDir, file)), `${file} should exist`);
  }

  const seniorGuide = JSON.parse(fs.readFileSync(path.join(outputDir, 'senior.json'), 'utf8'));
  assert.equal(seniorGuide.level, 'Senior');
  assert.equal(seniorGuide.phases[1].type, 'technical');
});
