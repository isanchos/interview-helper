const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { URL } = require('node:url');

const { buildFeedbackFilename } = require('./src/filename-utils.js');

const LEVEL_ORDER = ['Junior', 'Middle', 'Senior', 'Lead', 'Architect'];
const REQUIRED_FEEDBACK_FIELDS = [
  'candidateName',
  'interviewerName',
  'level',
  'interviewDate',
  'startedAt',
  'completedAt',
  'durationSeconds',
  'areas',
  'responses',
  'softSkills',
  'recommendation',
  'hireDecision',
  'notes',
];

function createServer(options = {}) {
  const staticDir = options.staticDir ?? __dirname;
  const dataDir = options.dataDir ?? path.join(__dirname, 'data');
  const feedbackDir = options.feedbackDir ?? path.resolve(__dirname, '..', '..', 'feedbacks');

  return http.createServer(async (request, response) => {
    try {
      const url = new URL(request.url, 'http://127.0.0.1');

      if (url.pathname.startsWith('/api/')) {
        await handleApiRequest({ request, response, url, dataDir, feedbackDir });
        return;
      }

      await serveStaticFile({ response, staticDir, pathname: url.pathname });
    } catch (error) {
      sendJson(response, 500, {
        error: error.message,
      });
    }
  });
}

async function handleApiRequest({ request, response, url, dataDir, feedbackDir }) {
  if (request.method === 'GET' && url.pathname === '/api/guides') {
    sendJson(response, 200, {
      guides: listGuides(dataDir),
    });
    return;
  }

  if (request.method === 'GET' && url.pathname.startsWith('/api/guides/')) {
    const levelKey = decodeURIComponent(url.pathname.slice('/api/guides/'.length));
    const guidePath = path.join(dataDir, `${levelKey.toLowerCase()}.json`);

    if (!fs.existsSync(guidePath)) {
      sendJson(response, 404, { error: `Guide not found for level '${levelKey}'.` });
      return;
    }

    sendJson(response, 200, JSON.parse(fs.readFileSync(guidePath, 'utf8')));
    return;
  }

  if (request.method === 'GET' && url.pathname === '/api/feedbacks') {
    sendJson(response, 200, {
      items: listFeedbacks(feedbackDir),
    });
    return;
  }

  if (request.method === 'GET' && url.pathname.startsWith('/api/feedbacks/')) {
    const filename = validateFilename(decodeURIComponent(url.pathname.slice('/api/feedbacks/'.length)));
    const filePath = path.join(feedbackDir, filename);

    if (!fs.existsSync(filePath)) {
      sendJson(response, 404, { error: `Feedback file '${filename}' was not found.` });
      return;
    }

    const feedback = readFeedbackFile(filePath);
    if (feedback.malformed) {
      sendJson(response, 422, feedback);
      return;
    }

    sendJson(response, 200, {
      filename,
      data: feedback.data,
    });
    return;
  }

  if (request.method === 'POST' && url.pathname === '/api/feedbacks') {
    ensureFeedbackDir(feedbackDir);
    const payload = validateFeedbackPayload(await readJsonBody(request));
    const existingFilenames = fs.readdirSync(feedbackDir).filter((entry) => entry.toLowerCase().endsWith('.json'));
    const filename = buildFeedbackFilename(payload.candidateName, payload.interviewDate, existingFilenames);

    fs.writeFileSync(path.join(feedbackDir, filename), JSON.stringify(payload, null, 2));
    sendJson(response, 201, {
      filename,
      savedPath: path.join(feedbackDir, filename),
    });
    return;
  }

  if (request.method === 'PUT' && url.pathname.startsWith('/api/feedbacks/')) {
    ensureFeedbackDir(feedbackDir);
    const filename = validateFilename(decodeURIComponent(url.pathname.slice('/api/feedbacks/'.length)));
    const payload = validateFeedbackPayload(await readJsonBody(request));
    const filePath = path.join(feedbackDir, filename);

    if (!fs.existsSync(filePath)) {
      sendJson(response, 404, { error: `Feedback file '${filename}' was not found.` });
      return;
    }

    fs.writeFileSync(filePath, JSON.stringify(payload, null, 2));
    sendJson(response, 200, {
      filename,
      savedPath: filePath,
    });
    return;
  }

  sendJson(response, 404, { error: 'Route not found.' });
}

function listGuides(dataDir) {
  if (!fs.existsSync(dataDir)) {
    throw new Error(`Guide data directory does not exist: ${dataDir}`);
  }

  return fs
    .readdirSync(dataDir)
    .filter((entry) => entry.toLowerCase().endsWith('.json'))
    .map((entry) => JSON.parse(fs.readFileSync(path.join(dataDir, entry), 'utf8')))
    .sort((left, right) => LEVEL_ORDER.indexOf(left.level) - LEVEL_ORDER.indexOf(right.level))
    .map((guide) => ({
      level: guide.level,
      title: guide.title,
      filename: guide.filename,
      duration: guide.duration,
    }));
}

function listFeedbacks(feedbackDir) {
  ensureFeedbackDir(feedbackDir);

  return fs
    .readdirSync(feedbackDir)
    .filter((entry) => entry.toLowerCase().endsWith('.json'))
    .map((filename) => readFeedbackFile(path.join(feedbackDir, filename)))
    .sort((left, right) => right.updatedAt.localeCompare(left.updatedAt))
    .map((item) => ({
      filename: item.filename,
      malformed: item.malformed,
      candidateName: item.data?.candidateName ?? null,
      interviewerName: item.data?.interviewerName ?? null,
      level: item.data?.level ?? null,
      interviewDate: item.data?.interviewDate ?? null,
      updatedAt: item.updatedAt,
      error: item.error ?? null,
    }));
}

function readFeedbackFile(filePath) {
  const filename = path.basename(filePath);
  const updatedAt = fs.statSync(filePath).mtime.toISOString();

  try {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    validateFeedbackPayload(data);
    return {
      filename,
      malformed: false,
      updatedAt,
      data,
    };
  } catch (error) {
    return {
      filename,
      malformed: true,
      updatedAt,
      error: error.message,
    };
  }
}

async function serveStaticFile({ response, staticDir, pathname }) {
  const requestedPath = pathname === '/' ? '/index.html' : pathname;
  const resolvedPath = resolveInside(staticDir, requestedPath);
  const fallbackPath = path.join(staticDir, 'index.html');
  const filePath = fs.existsSync(resolvedPath) ? resolvedPath : fallbackPath;

  if (!fs.existsSync(filePath)) {
    sendJson(response, 404, { error: 'Static file not found.' });
    return;
  }

  response.writeHead(200, {
    'content-type': contentTypeFor(filePath),
  });
  response.end(fs.readFileSync(filePath));
}

function resolveInside(baseDir, requestedPath) {
  const resolvedPath = path.resolve(baseDir, `.${requestedPath}`);
  const basePath = path.resolve(baseDir);

  if (!resolvedPath.startsWith(basePath)) {
    throw new Error('Invalid path.');
  }

  return resolvedPath;
}

function validateFilename(filename) {
  if (!filename || filename !== path.basename(filename) || /[\\/]/.test(filename)) {
    throw new Error('Invalid filename.');
  }

  return filename;
}

function validateFeedbackPayload(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new Error('Feedback payload must be a JSON object.');
  }

  for (const field of REQUIRED_FEEDBACK_FIELDS) {
    if (!(field in payload)) {
      throw new Error(`Feedback payload is missing required field '${field}'.`);
    }
  }

  return payload;
}

function ensureFeedbackDir(feedbackDir) {
  fs.mkdirSync(feedbackDir, { recursive: true });
}

function contentTypeFor(filePath) {
  const extension = path.extname(filePath).toLowerCase();
  const contentTypes = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
  };

  return contentTypes[extension] ?? 'application/octet-stream';
}

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    'content-type': 'application/json; charset=utf-8',
  });
  response.end(JSON.stringify(payload, null, 2));
}

async function readJsonBody(request) {
  const chunks = [];

  for await (const chunk of request) {
    chunks.push(chunk);
  }

  const text = Buffer.concat(chunks).toString('utf8');
  return text ? JSON.parse(text) : {};
}

if (require.main === module) {
  const port = Number(process.env.PORT ?? '4173');
  const server = createServer();
  server.listen(port, '127.0.0.1', () => {
    process.stdout.write(`Interview tool running at http://127.0.0.1:${port}\n`);
  });
}

module.exports = {
  createServer,
};
