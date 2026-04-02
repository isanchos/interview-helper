const { normalizeAreaId, resolvePracticalTaskArea, getSessionQuestionCount } = require('./guide-model.js');

function parseGuideMarkdown(markdown, options) {
  const { level, filename, practicalTaskMap } = options;
  const phases = extractPhases(markdown);
  const title = extractTitle(markdown);
  const duration = extractDuration(markdown);

  return {
    title,
    level,
    filename,
    duration,
    phases: [
      parseIceBreakersPhase(phases[1]),
      parseTechnicalPhase(phases[2], level),
      parsePracticalPhase(phases[3], level, practicalTaskMap),
      parseBehavioralPhase(phases[4]),
      parseWrapUpPhase(phases[5]),
    ].filter(Boolean),
    assessmentTemplate: extractAssessmentTemplate(phases[6], level),
  };
}

function extractTitle(markdown) {
  const match = markdown.match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : '';
}

function extractDuration(markdown) {
  const headerMatch = markdown.match(/\*\*Duration:\*\*\s*([^\r\n|]+?)(?:\s*\||\s*$)/m);
  if (headerMatch) {
    return headerMatch[1].trim();
  }

  const tableMatch = markdown.match(/\|\s+\*\*Total\*\*\s+\|\s+\*\*([^*]+)\*\*\s+\|/i);
  return tableMatch ? tableMatch[1].trim() : '';
}

function extractPhases(markdown) {
  const phaseRegex = /^##\s+phase\s+(\d+)\s+[—-]\s+(.+)$/gim;
  const matches = [...markdown.matchAll(phaseRegex)];
  const phases = {};

  for (let index = 0; index < matches.length; index += 1) {
    const current = matches[index];
    const next = matches[index + 1];
    const phaseNumber = Number(current[1]);
    const title = current[2].trim();
    const start = current.index + current[0].length;
    const end = next ? next.index : markdown.length;

    phases[phaseNumber] = {
      id: `phase-${phaseNumber}`,
      title,
      content: markdown.slice(start, end).trim(),
    };
  }

  return phases;
}

function parseIceBreakersPhase(phase) {
  if (!phase) return null;

  const items = extractQuestionLikeItems(
    phase.content,
    /\*\*Q\d+[.:]\s*(.+?)\*\*[\r\n]+- \*\*Purpose:\*\* (.+)[\r\n]+- \*\*(?:Interviewer tip|Tip):\*\* (.+)/g
  ).map((item, index) => ({
    id: `icebreaker-${index + 1}`,
    kind: 'ice_breaker',
    question: item[1].trim(),
    purpose: item[2].trim(),
    interviewerTip: item[3].trim(),
  }));

  return {
    id: phase.id,
    title: phase.title,
    type: 'ice_breakers',
    items,
  };
}

function parseTechnicalPhase(phase, level) {
  if (!phase) return null;

  const blockRegex = /^###\s+2\.\d+\s+(.+?)(?:\s+\[(Mandatory|Optional)\s+\|\s+Expected:\s+(.+?)\s+\|\s+(.+?)\])?$/gim;
  const matches = [...phase.content.matchAll(blockRegex)];
  const blocks = [];

  for (let index = 0; index < matches.length; index += 1) {
    const current = matches[index];
    const next = matches[index + 1];
    const title = current[1].trim();
    const start = current.index + current[0].length;
    const end = next ? next.index : phase.content.length;
    const body = phase.content.slice(start, end).trim();
    const meta = extractBlockMeta(body, {
      obligation: current[2],
      expected: current[3],
      timeBudget: current[4],
    });

    const areaId = normalizeAreaId(title);
    const questions = parseTechnicalQuestions(body, areaId);
    blocks.push({
      id: areaId,
      title,
      obligation: meta.obligation,
      expected: meta.expected,
      timeBudget: meta.timeBudget,
      sessionQuestionCount: getSessionQuestionCount(level, areaId, questions.length),
      questions,
    });
  }

  return {
    id: phase.id,
    title: phase.title,
    type: 'technical',
    blocks,
  };
}

function parseTechnicalQuestions(body, areaId) {
  const segments = splitByQuestionHeaders(body);

  return segments.map((segment, index) => {
    const question = firstMatch(segment, /\*\*Q\d+[.:]\s*(.+?)\*\*/)?.trim() ?? '';
    const modelAnswer = firstMatch(segment, /\*\*Model Answer:\*\*\s*([\s\S]*?)(?=\n\*\*Follow-up 1:\*\*)/)?.trim() ?? '';
    const followUp1 = firstMatch(segment, /\*\*Follow-up 1:\*\*\s*(.+)/)?.trim() ?? '';
    const followUp2 = firstMatch(segment, /\*\*Follow-up 2:\*\*\s*(.+)/)?.trim() ?? '';
    const meta = extractQuestionMeta(segment);

    return {
      id: `${areaId}-q${index + 1}`,
      kind: 'technical_question',
      question,
      group: meta.group ?? null,
      complexity: meta.complexity ?? null,
      sourceOrder: index + 1,
      modelAnswer,
      followUps: [followUp1, followUp2].filter(Boolean),
      strongSignals: extractSignalList(segment, '✅'),
      weakSignals: extractSignalList(segment, '⚠️'),
    };
  });
}

function parsePracticalPhase(phase, level, practicalTaskMap) {
  if (!phase) return null;

  const taskRegex = /^###\s+Task\s+\d+\s*[:—-]\s*(.+?)(?:\s+\((.+?)\))?$/gim;
  const matches = [...phase.content.matchAll(taskRegex)];
  const items = [];

  for (let index = 0; index < matches.length; index += 1) {
    const current = matches[index];
    const next = matches[index + 1];
    const title = current[1].trim();
    const start = current.index + current[0].length;
    const end = next ? next.index : phase.content.length;
    const body = phase.content.slice(start, end).trim();
    const timeBudget = current[2]?.trim() || firstMatch(body, /\*\*Time:\*\*\s*([^\n|]+)/)?.trim() || '';

    items.push({
      id: `practical-${index + 1}`,
      kind: 'practical_task',
      title,
      prompt: extractPrompt(body),
      timeBudget,
      primaryArea: resolvePracticalTaskArea(practicalTaskMap, level, title),
      evaluationCriteria: extractBulletSection(body, 'Evaluation criteria'),
    });
  }

  return {
    id: phase.id,
    title: phase.title,
    type: 'practical',
    items,
  };
}

function parseBehavioralPhase(phase) {
  if (!phase) return null;

  const segments = splitByQuestionHeaders(phase.content);
  const items = segments.map((segment, index) => ({
    id: `behavioral-${index + 1}`,
    kind: 'behavioral_question',
    question: firstMatch(segment, /\*\*Q\d+[.:]\s*(.+?)\*\*/)?.trim() ?? '',
    goodPatterns:
      extractInlineList(segment, 'Good answer patterns') ||
      extractInlineList(segment, 'Good patterns') ||
      extractBulletSection(segment, 'Good answer patterns') ||
      extractBulletSection(segment, 'Good patterns'),
    weakPatterns:
      extractInlineList(segment, 'Weak answer patterns') ||
      extractInlineList(segment, 'Weak patterns') ||
      extractBulletSection(segment, 'Weak answer patterns') ||
      extractBulletSection(segment, 'Weak patterns'),
  }));

  return {
    id: phase.id,
    title: phase.title,
    type: 'behavioral',
    items,
  };
}

function parseWrapUpPhase(phase) {
  if (!phase) return null;

  return {
    id: phase.id,
    title: phase.title,
    type: 'wrap_up',
    items: [
      {
        id: 'wrap-up-1',
        kind: 'wrap_up_note',
        content: phase.content,
      },
    ],
  };
}

function extractAssessmentTemplate(phase, level) {
  const content = phase?.content ?? '';
  const recommendationLine = firstMatch(content, /SENIORITY RECOMMENDATION:\s*([^\n]+)/i) ?? '';
  const recommendationOptions = [...recommendationLine.matchAll(/\[\s\]\s*([^\[\]]+?)(?=\s+\[\s\]|$)/g)].map((match) =>
    match[1].trim()
  );

  const thresholdBlock =
    firstMatch(content, /MINIMUM TO HIRE AS [\s\S]*?:\s*([\s\S]*?)(?=\nSENIORITY RECOMMENDATION:|\nHIRE DECISION:)/i) ?? '';
  const minimumAverage = Number(firstMatch(thresholdBlock, /avg\s*[≥>=]+\s*(\d+(?:\.\d+)?)/i)) || null;
  const minimumAreaScore = Number(firstMatch(thresholdBlock, /below\s+(\d+(?:\.\d+)?)/i)) || null;

  return {
    hireDecisionOptions: ['Hire', 'No Hire', 'On Hold'],
    levelSpecificScoreFields: levelSpecificScoreFieldsFor(level),
    levelSpecificNoteFields: levelSpecificNoteFieldsFor(level),
    recommendationOptions,
    thresholdReference: {
      minimumAverage,
      minimumAreaScore,
      notes: thresholdBlock.replace(/\s+/g, ' ').trim(),
    },
    level,
  };
}

function extractBlockMeta(body, inlineMeta) {
  if (inlineMeta.obligation && inlineMeta.expected && inlineMeta.timeBudget) {
    return {
      obligation: inlineMeta.obligation.trim(),
      expected: cleanExpected(inlineMeta.expected),
      timeBudget: inlineMeta.timeBudget.trim(),
    };
  }

  const bracketMeta = body.match(/^\*\*\[(Mandatory|Optional)\s+\|\s+Expected:\s+(.+?)\s+\|\s+(.+?)\]\*\*/m);
  if (bracketMeta) {
    return {
      obligation: bracketMeta[1].trim(),
      expected: cleanExpected(bracketMeta[2]),
      timeBudget: bracketMeta[3].trim(),
    };
  }

  const quoteMeta = body.match(/^\>\s+\*\*Obligation:\*\*\s+(Mandatory|Optional)\s+\|\s+\*\*Expected Proficiency:\*\*\s+(.+?)\s+\|\s+\*\*Time Budget:\*\*\s+(.+)$/m);
  if (quoteMeta) {
    return {
      obligation: quoteMeta[1].trim(),
      expected: cleanExpected(quoteMeta[2]),
      timeBudget: quoteMeta[3].trim(),
    };
  }

  return {
    obligation: 'Optional',
    expected: '',
    timeBudget: '',
  };
}

function extractQuestionMeta(segment) {
  const match = segment.match(/<!--\s*meta\s+(.*?)\s*-->/);
  if (!match) return {};
  const meta = {};
  for (const [, key, value] of match[1].matchAll(/([\w-]+):([\w-]+)/g)) {
    meta[key] = isNaN(Number(value)) ? value : Number(value);
  }
  return meta;
}

function splitByQuestionHeaders(content) {
  // The optional prefix captures a <!-- meta ... --> comment immediately before the heading.
  // No blank line is allowed between comment and heading (the \s*\r?\n ensures they are adjacent).
  const regex = /(?:<!--\s*meta[^>]*?-->\s*\r?\n)?\*\*Q\d+[.:]\s*.+?\*\*/g;
  const matches = [...content.matchAll(regex)];

  return matches.map((match, index) => {
    const start = match.index;
    const end = index + 1 < matches.length ? matches[index + 1].index : content.length;
    return content.slice(start, end).trim();
  });
}

function extractQuestionLikeItems(content, regex) {
  return [...content.matchAll(regex)];
}

function extractPrompt(body) {
  const promptMatch =
    firstMatch(body, /\*\*(?:Give to candidate|Task description \(read to candidate\)|Task Description):\*\*\s*([\s\S]*?)(?=\n\*\*(?:Model Solution|Java model solution|Expected Answer|Evaluation criteria):\*\*)/) ??
    '';

  return promptMatch.trim();
}

function extractSignalList(segment, icon) {
  const inline = firstMatch(segment, new RegExp(`\\*\\*${escapeRegex(icon)} [^*]+:\\*\\*\\s*(.+)`));
  if (inline) {
    return inline
      .split(';')
      .map((item) => item.trim())
      .filter(Boolean);
  }

  const label = icon === '✅' ? '✅ Strong signals' : '⚠️ Weak signals';
  return extractBulletSection(segment, label);
}

function extractBulletSection(content, label) {
  const escapedLabel = escapeRegex(label);
  const block =
    firstMatch(content, new RegExp(`\\*\\*${escapedLabel}:\\*\\*\\s*([\\s\\S]*?)(?=\\n\\*\\*|\\n### |\\n---|$)`)) ?? '';

  return block
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.startsWith('- '))
    .map((line) => line.slice(2).trim());
}

function extractInlineList(content, label) {
  const value = firstMatch(content, new RegExp(`- \\*\\*${escapeRegex(label)}:\\*\\*\\s*(.+)`));
  if (!value) return [];
  return value
    .split(';')
    .map((item) => item.trim())
    .filter(Boolean);
}

function firstMatch(content, regex) {
  const match = content.match(regex);
  return match ? match[1] : null;
}

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function cleanExpected(value) {
  return String(value ?? '')
    .replace(/\([^)]*\)/g, '')
    .trim();
}

function levelSpecificScoreFieldsFor(level) {
  if (level === 'Lead') {
    return ['leadershipSignals'];
  }

  if (level === 'Architect') {
    return ['tradeoffReasoning', 'systemsThinkingAtScale', 'stakeholderCommunication'];
  }

  return [];
}

function levelSpecificNoteFieldsFor(level) {
  if (level === 'Lead') {
    return ['leadershipObservations'];
  }

  if (level === 'Architect') {
    return ['architecturalThinkingNotes'];
  }

  return [];
}

module.exports = {
  parseGuideMarkdown,
};
