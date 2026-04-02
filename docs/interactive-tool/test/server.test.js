const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const { createServer } = require('../server');

function createFixtureWorkspace() {
  const rootDir = fs.mkdtempSync(path.join(os.tmpdir(), 'interview-tool-server-'));
  const staticDir = path.join(rootDir, 'static');
  const dataDir = path.join(rootDir, 'data');
  const feedbackDir = path.join(rootDir, 'feedbacks');

  fs.mkdirSync(staticDir, { recursive: true });
  fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(path.join(staticDir, 'index.html'), '<!doctype html><title>Interview Tool</title>');
  fs.writeFileSync(
    path.join(dataDir, 'junior.json'),
    JSON.stringify(
      {
        level: 'Junior',
        title: 'Junior Guide',
        filename: '01-junior-guide.md',
        duration: '60 minutes',
      },
      null,
      2
    )
  );

  return { rootDir, staticDir, dataDir, feedbackDir };
}

async function startServer() {
  const fixture = createFixtureWorkspace();
  const server = createServer({
    staticDir: fixture.staticDir,
    dataDir: fixture.dataDir,
    feedbackDir: fixture.feedbackDir,
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();

  return {
    ...fixture,
    server,
    baseUrl: `http://127.0.0.1:${address.port}`,
  };
}

async function stopServer(server) {
  await new Promise((resolve, reject) => server.close((error) => (error ? reject(error) : resolve())));
}

test('createServer serves the static index file at root', async () => {
  const app = await startServer();

  try {
    const response = await fetch(`${app.baseUrl}/`);
    const html = await response.text();

    assert.equal(response.status, 200);
    assert.match(html, /Interview Tool/);
  } finally {
    await stopServer(app.server);
  }
});

test('createServer returns guide summaries and individual guide payloads', async () => {
  const app = await startServer();

  try {
    const listResponse = await fetch(`${app.baseUrl}/api/guides`);
    const listPayload = await listResponse.json();
    const guideResponse = await fetch(`${app.baseUrl}/api/guides/junior`);
    const guidePayload = await guideResponse.json();

    assert.equal(listResponse.status, 200);
    assert.equal(listPayload.guides.length, 1);
    assert.deepEqual(listPayload.guides[0], {
      level: 'Junior',
      title: 'Junior Guide',
      filename: '01-junior-guide.md',
      duration: '60 minutes',
    });

    assert.equal(guideResponse.status, 200);
    assert.equal(guidePayload.level, 'Junior');
    assert.equal(guidePayload.filename, '01-junior-guide.md');
  } finally {
    await stopServer(app.server);
  }
});

test('createServer saves new feedback with sanitized collision-safe filenames', async () => {
  const app = await startServer();

  try {
    const payload = {
      candidateName: 'Jane / Doe',
      interviewerName: 'Interviewer',
      level: 'Junior',
      interviewDate: '2026-03-30',
      startedAt: '2026-03-30T10:00:00.000Z',
      completedAt: '2026-03-30T11:00:00.000Z',
      durationSeconds: 3600,
      areas: [],
      responses: {},
      softSkills: {},
      recommendation: 'Hire as Junior',
      hireDecision: 'Hire',
      notes: {},
    };

    const firstResponse = await fetch(`${app.baseUrl}/api/feedbacks`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const firstSaved = await firstResponse.json();

    const secondResponse = await fetch(`${app.baseUrl}/api/feedbacks`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const secondSaved = await secondResponse.json();

    assert.equal(firstResponse.status, 201);
    assert.equal(firstSaved.filename, 'jane_doe_2026-03-30.json');
    assert.equal(secondSaved.filename, 'jane_doe_2026-03-30_2.json');
    assert.ok(fs.existsSync(path.join(app.feedbackDir, firstSaved.filename)));
    assert.ok(fs.existsSync(path.join(app.feedbackDir, secondSaved.filename)));
  } finally {
    await stopServer(app.server);
  }
});

test('createServer lists valid and malformed feedback files and returns malformed details clearly', async () => {
  const app = await startServer();

  try {
    fs.mkdirSync(app.feedbackDir, { recursive: true });
    fs.writeFileSync(
      path.join(app.feedbackDir, 'valid.json'),
      JSON.stringify(
        {
          candidateName: 'Jane Doe',
          interviewerName: 'Interviewer',
          level: 'Junior',
          interviewDate: '2026-03-30',
          startedAt: '2026-03-30T10:00:00.000Z',
          completedAt: '2026-03-30T11:00:00.000Z',
          durationSeconds: 3600,
          areas: [],
          responses: {},
          softSkills: {},
          recommendation: 'Hire as Junior',
          hireDecision: 'Hire',
          notes: {},
        },
        null,
        2
      )
    );
    fs.writeFileSync(path.join(app.feedbackDir, 'broken.json'), '{not-json');

    const listResponse = await fetch(`${app.baseUrl}/api/feedbacks`);
    const listPayload = await listResponse.json();
    const brokenResponse = await fetch(`${app.baseUrl}/api/feedbacks/broken.json`);
    const brokenPayload = await brokenResponse.json();

    assert.equal(listResponse.status, 200);
    assert.equal(listPayload.items.length, 2);
    assert.equal(listPayload.items.find((item) => item.filename === 'valid.json').malformed, false);
    assert.equal(listPayload.items.find((item) => item.filename === 'broken.json').malformed, true);

    assert.equal(brokenResponse.status, 422);
    assert.equal(brokenPayload.filename, 'broken.json');
    assert.equal(brokenPayload.malformed, true);
    assert.match(brokenPayload.error, /JSON/i);
  } finally {
    await stopServer(app.server);
  }
});

test('createServer overwrites the same feedback file on explicit update', async () => {
  const app = await startServer();

  try {
    fs.mkdirSync(app.feedbackDir, { recursive: true });
    const filename = 'jane_doe_2026-03-30.json';
    fs.writeFileSync(
      path.join(app.feedbackDir, filename),
      JSON.stringify(
        {
          candidateName: 'Jane Doe',
          interviewerName: 'Interviewer',
          level: 'Junior',
          interviewDate: '2026-03-30',
          startedAt: '2026-03-30T10:00:00.000Z',
          completedAt: '2026-03-30T11:00:00.000Z',
          durationSeconds: 3600,
          areas: [],
          responses: {},
          softSkills: {},
          recommendation: 'Hire as Junior',
          hireDecision: 'Hire',
          notes: { justification: 'Before' },
        },
        null,
        2
      )
    );

    const updateResponse = await fetch(`${app.baseUrl}/api/feedbacks/${filename}`, {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        candidateName: 'Jane Doe',
        interviewerName: 'Interviewer',
        level: 'Junior',
        interviewDate: '2026-03-30',
        startedAt: '2026-03-30T10:00:00.000Z',
        completedAt: '2026-03-30T11:30:00.000Z',
        durationSeconds: 5400,
        areas: [],
        responses: {},
        softSkills: {},
        recommendation: 'Hire as Junior',
        hireDecision: 'Hire',
        notes: { justification: 'After' },
      }),
    });

    const updatedFile = JSON.parse(fs.readFileSync(path.join(app.feedbackDir, filename), 'utf8'));

    assert.equal(updateResponse.status, 200);
    assert.equal(updatedFile.notes.justification, 'After');
    assert.equal(updatedFile.durationSeconds, 5400);
  } finally {
    await stopServer(app.server);
  }
});
