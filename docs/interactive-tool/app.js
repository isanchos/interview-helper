(function () {
  const AppState = window.InterviewToolAppState;
  const AreaLabels = window.InterviewToolAreaLabels;
  const DisclosureUtils = window.InterviewToolDisclosureUtils;
  const SessionModel = window.InterviewToolSessionModel;
  const InterviewFlow = window.InterviewToolFlow;
  const FeedbackUtils = window.InterviewToolFeedbackUtils;

  const SCORE_OPTIONS = [
    { value: '', label: 'Not scored yet' },
    { value: '1', label: '1 — Zero' },
    { value: '2', label: '2 — Basic' },
    { value: '3', label: '3 — Entry' },
    { value: '4', label: '4 — Average' },
    { value: '5', label: '5 — Good' },
    { value: '6', label: '6 — Expert' },
  ];
  const STATUS_OPTIONS = [
    { value: 'pending', label: 'Pending' },
    { value: 'completed', label: 'Completed' },
    { value: 'skipped', label: 'Skipped' },
    { value: 'needs_follow_up', label: 'Needs follow-up' },
  ];
  const appState = {
    view: 'start',
    loading: true,
    error: '',
    guides: [],
    guideMap: {},
    guideDetails: {},
    startForm: {
      candidateName: '',
      interviewerName: '',
      level: '',
    },
    session: null,
    runnerSteps: [],
    currentStepIndex: 0,
    saveStatus: null,
    feedbacks: [],
    feedbackFilters: {
      search: '',
      level: 'all',
      state: 'all',
    },
    feedbackDetail: null,
    summaryExpandedAreaId: null,
    feedbackExpandedAreaId: null,
    timerId: null,
  };

  document.addEventListener('DOMContentLoaded', initialize);

  async function initialize() {
    await loadBootstrapData();
    wireDelegatedEvents();
    ensureTimer();
    render();
  }

  function wireDelegatedEvents() {
    document.addEventListener('click', handleClick);
    document.addEventListener('input', handleInput);
    document.addEventListener('change', handleChange);
  }

  async function loadBootstrapData() {
    try {
      appState.loading = true;
      const guidesResponse = await fetchJson('/api/guides');
      const feedbacksResponse = await fetchJson('/api/feedbacks');

      appState.guides = guidesResponse.guides;
      appState.guideMap = Object.fromEntries(
        guidesResponse.guides.map((guide) => [guide.level, guide])
      );
      appState.feedbacks = feedbacksResponse.items;
      appState.startForm.level = appState.startForm.level || appState.guides[0]?.level || '';
      if (appState.startForm.level) {
        await ensureGuideDetails(appState.startForm.level);
      }
      appState.loading = false;
    } catch (error) {
      appState.loading = false;
      appState.error = error.message;
    }
  }

  function ensureTimer() {
    if (appState.timerId) return;

    appState.timerId = window.setInterval(() => {
      if (appState.session) {
        updateLiveTimers();
      }
    }, 1000);
  }

  async function handleClick(event) {
    const actionElement = event.target.closest('[data-action]');
    if (!actionElement) return;

    const action = actionElement.dataset.action;

    try {
      if (action === 'nav-start') {
        appState.view = 'start';
        render();
        return;
      }

      if (action === 'nav-feedbacks') {
        await refreshFeedbacks();
        appState.view = 'feedbacks';
        render();
        return;
      }

      if (action === 'start-session') {
        await startSession();
        return;
      }

      if (action === 'back-to-runner') {
        appState.view = 'runner';
        render();
        return;
      }

      if (action === 'runner-next') {
        goToNextStep();
        return;
      }

      if (action === 'runner-prev') {
        appState.currentStepIndex = Math.max(0, appState.currentStepIndex - 1);
        render();
        return;
      }

      if (action === 'runner-skip') {
        mutateCurrentResponse((response) => {
          response.status = 'skipped';
          response.score = null;
        });
        goToNextStep();
        return;
      }

      if (action === 'open-summary') {
        await enterSummaryView();
        return;
      }

      if (action === 'save-summary') {
        await saveCurrentSession();
        return;
      }

      if (action === 'toggle-summary-area') {
        AppState.toggleSummaryArea(appState, actionElement.dataset.areaId);
        render();
        return;
      }

      if (action === 'toggle-feedback-area') {
        AppState.toggleFeedbackArea(appState, actionElement.dataset.areaId);
        render();
        return;
      }

      if (action === 'start-new-session') {
        AppState.resetForNewSession(appState);
        render();
        return;
      }

      if (action === 'refresh-feedbacks') {
        await refreshFeedbacks();
        render();
        return;
      }

      if (action === 'open-feedback') {
        await openFeedback(actionElement.dataset.filename, false);
        return;
      }

      if (action === 'edit-feedback') {
        await openFeedback(actionElement.dataset.filename, true);
        return;
      }

      if (action === 'save-feedback-detail') {
        await saveFeedbackDetail();
        return;
      }

      if (action === 'back-feedbacks') {
        appState.view = 'feedbacks';
        render();
        return;
      }

      if (action === 'jump-step') {
        appState.currentStepIndex = Number(actionElement.dataset.stepIndex);
        appState.view = 'runner';
        render();
        return;
      }
    } catch (error) {
      appState.saveStatus = {
        type: 'error',
        message: error.message,
      };
      render();
    }
  }

  function handleInput(event) {
    const target = event.target;

    if (target.dataset.bind === 'start-candidate') {
      AppState.applyStartFieldChange(appState, target.dataset.bind, target.value);
      return;
    }

    if (target.dataset.bind === 'start-interviewer') {
      AppState.applyStartFieldChange(appState, target.dataset.bind, target.value);
      return;
    }

    if (target.dataset.bind === 'start-level') {
      AppState.applyStartFieldChange(appState, target.dataset.bind, target.value);
      ensureGuideDetails(target.value).then(render).catch((error) => {
        appState.saveStatus = { type: 'error', message: error.message };
        render();
      });
      render();
      return;
    }

    if (target.dataset.bind === 'runner-comment') {
      mutateCurrentResponse((response) => {
        response.comment = target.value;
      });
      return;
    }

    if (target.dataset.bind === 'feedback-search') {
      appState.feedbackFilters.search = target.value;
      render();
      return;
    }

    if (target.dataset.bind === 'summary-note') {
      appState.session.summary.notes[target.dataset.key] = target.value;
      return;
    }

    if (target.dataset.bind === 'summary-level-note') {
      appState.session.summary.levelSpecificNotes[target.dataset.key] = target.value;
      return;
    }

    if (target.dataset.bind === 'feedback-note') {
      appState.feedbackDetail.data.notes[target.dataset.key] = target.value;
      return;
    }

    if (target.dataset.bind === 'feedback-level-note') {
      appState.feedbackDetail.data.levelSpecificNotes[target.dataset.key] = target.value;
      return;
    }
  }

  function handleChange(event) {
    const target = event.target;

    if (target.dataset.bind === 'runner-status') {
      mutateCurrentResponse((response) => {
        response.status = target.value;
        if (target.value !== 'completed') {
          response.score = null;
        }
      });
      render();
      return;
    }

    if (target.dataset.bind === 'runner-score') {
      mutateCurrentResponse((response) => {
        response.score = target.value ? Number(target.value) : null;
        if (response.score !== null && response.status === 'pending') {
          response.status = 'completed';
        }
      });
      return;
    }

    if (target.dataset.bind === 'feedback-level') {
      appState.feedbackFilters.level = target.value;
      render();
      return;
    }

    if (target.dataset.bind === 'feedback-state') {
      appState.feedbackFilters.state = target.value;
      render();
      return;
    }

    if (target.dataset.bind === 'summary-soft-skill') {
      appState.session.summary.softSkills[target.dataset.key] = target.value ? Number(target.value) : null;
      return;
    }

    if (target.dataset.bind === 'summary-level-score') {
      appState.session.summary.levelSpecificScores[target.dataset.key] = target.value ? Number(target.value) : null;
      return;
    }

    if (target.dataset.bind === 'summary-recommendation') {
      appState.session.summary.recommendation = target.value;
      return;
    }

    if (target.dataset.bind === 'summary-hire-decision') {
      appState.session.summary.hireDecision = target.value;
      return;
    }

    if (target.dataset.bind === 'feedback-soft-skill') {
      appState.feedbackDetail.data.softSkills[target.dataset.key] = target.value ? Number(target.value) : null;
      return;
    }

    if (target.dataset.bind === 'feedback-level-score') {
      appState.feedbackDetail.data.levelSpecificScores[target.dataset.key] = target.value ? Number(target.value) : null;
      return;
    }

    if (target.dataset.bind === 'feedback-recommendation') {
      appState.feedbackDetail.data.recommendation = target.value;
      return;
    }

    if (target.dataset.bind === 'feedback-hire-decision') {
      appState.feedbackDetail.data.hireDecision = target.value;
      return;
    }
  }

  async function startSession() {
    const candidateName = appState.startForm.candidateName.trim();
    const interviewerName = appState.startForm.interviewerName.trim();
    const level = appState.startForm.level;

    if (!candidateName || !interviewerName || !level) {
      throw new Error('Candidate name, interviewer name, and level are required.');
    }

    const guide = await fetchJson(`/api/guides/${encodeURIComponent(level.toLowerCase())}`);
    appState.guideDetails[level] = guide;
    const session = SessionModel.createDraftSession({
      candidateName,
      interviewerName,
      guide,
      nowIso: new Date().toISOString(),
    });
    AppState.beginRunnerSession(appState, session, InterviewFlow.buildInterviewSteps);
    render();
  }

  function mutateCurrentResponse(mutator) {
    if (!appState.session) return;

    const step = getCurrentStep();
    if (!step) return;

    const response = findResponseByStep(step);
    if (!response) return;
    mutator(response);
  }

  function findResponseByStep(step) {
    if (!step || !appState.session) return null;

    if (step.phaseType === 'technical') {
      return appState.session.responses.technical[step.itemId];
    }

    if (step.phaseType === 'practical') {
      return appState.session.responses.practicalTasks.find((item) => item.id === step.itemId);
    }

    if (step.phaseType === 'behavioral') {
      return appState.session.responses.behavioralQuestions.find((item) => item.id === step.itemId);
    }

    if (step.phaseType === 'ice_breakers') {
      return appState.session.responses.icebreakers.find((item) => item.id === step.itemId);
    }

    return null;
  }

  function goToNextStep() {
    if (appState.currentStepIndex >= appState.runnerSteps.length - 1) {
      enterSummaryView();
      return;
    }

    appState.currentStepIndex += 1;
    render();
  }

  async function enterSummaryView() {
    appState.view = 'summary';
    render();
    if (appState.session && !appState.session.savedFilename) {
      await saveCurrentSession(true);
    }
  }

  async function saveCurrentSession(isAutoSave = false) {
    const payload = SessionModel.buildFeedbackPayload(appState.session, {
      completedAtIso: new Date().toISOString(),
      durationSeconds: getElapsedSeconds(),
    });

    const method = appState.session.savedFilename ? 'PUT' : 'POST';
    const endpoint = appState.session.savedFilename
      ? `/api/feedbacks/${encodeURIComponent(appState.session.savedFilename)}`
      : '/api/feedbacks';

    const result = await fetchJson(endpoint, {
      method,
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    });

    appState.session.savedFilename = result.filename;
    appState.session.savedPath = result.savedPath;
    appState.saveStatus = {
      type: 'success',
      message: isAutoSave
        ? `Auto-saved to ${result.filename}`
        : `Saved changes to ${result.filename}`,
    };
    await refreshFeedbacks();
    render();
  }

  async function refreshFeedbacks() {
    const payload = await fetchJson('/api/feedbacks');
    appState.feedbacks = payload.items;
  }

  async function openFeedback(filename, editable) {
    const response = await fetch(`/api/feedbacks/${encodeURIComponent(filename)}`);
    const payload = await response.json();

    appState.feedbackDetail = {
      filename,
      editable,
      malformed: response.status === 422,
      error: payload.error || null,
      data: payload.data || null,
    };
    appState.feedbackExpandedAreaId = null;
    appState.view = 'feedback-detail';
    render();
  }

  async function saveFeedbackDetail() {
    const detail = appState.feedbackDetail;
    await fetchJson(`/api/feedbacks/${encodeURIComponent(detail.filename)}`, {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(detail.data),
    });

    appState.saveStatus = {
      type: 'success',
      message: `Saved changes to ${detail.filename}`,
    };
    await refreshFeedbacks();
    render();
  }

  function getCurrentStep() {
    return appState.runnerSteps[appState.currentStepIndex] ?? null;
  }

  function getStepData(step) {
    const guide = appState.session?.guide;
    if (!guide || !step) return null;

    const phase = guide.phases.find((item) => item.id === step.phaseId);
    if (!phase) return null;

    if (step.phaseType === 'technical') {
      const block = phase.blocks.find((item) => item.id === step.blockId);
      const question = block.questions.find((item) => item.id === step.itemId);
      return { phase, block, item: question };
    }

    const item = phase.items.find((entry) => entry.id === step.itemId);
    return { phase, block: null, item };
  }

  function render() {
    const app = document.getElementById('app');
    if (!app) return;

    if (appState.loading) {
      app.innerHTML = '<main class="layout"><section class="panel"><p>Loading interview tool…</p></section></main>';
      return;
    }

    if (appState.error) {
      app.innerHTML = `<main class="layout"><section class="panel"><h2>Unable to load the tool</h2><p>${escapeHtml(appState.error)}</p></section></main>`;
      return;
    }

    app.innerHTML = `
      <main class="layout">
        ${renderSidebar()}
        <section class="main">
          ${renderCurrentView()}
        </section>
      </main>
    `;
    updateLiveTimers();
  }

  function renderSidebar() {
    const session = appState.session;
    const previewGuide = appState.guideDetails[appState.startForm.level];
    const preview = previewGuide ? SessionModel.buildGuidePreview(previewGuide) : null;

    return `
      <aside class="sidebar">
        <div class="brand">
          <p class="eyebrow">Java Interview Driver</p>
          <h1>Interview Tool</h1>
          <p class="muted">Run a live interview, auto-save the feedback JSON, and reopen past sessions from the browser.</p>
        </div>

        <div class="sidebar-nav">
          <button data-action="nav-start" class="${appState.view === 'start' || appState.view === 'runner' || appState.view === 'summary' ? 'active' : ''}">Interview Session</button>
          <button data-action="nav-feedbacks" class="${appState.view === 'feedbacks' || appState.view === 'feedback-detail' ? 'active' : ''}">Past Feedbacks</button>
        </div>

        <div class="meta-list">
          <div class="meta-row">
            <div class="muted">Timer</div>
            <div class="timer js-live-timer">${session ? formatElapsed(getElapsedSeconds()) : '00:00:00'}</div>
          </div>
          <div class="meta-row">
            <div class="muted">Current view</div>
            <div>${escapeHtml(viewLabel(appState.view))}</div>
          </div>
          ${session ? `
            <div class="meta-row">
              <div class="muted">Candidate</div>
              <div>${escapeHtml(session.candidateName)}</div>
            </div>
            <div class="meta-row">
              <div class="muted">Level</div>
              <div>${escapeHtml(session.level)}</div>
            </div>
          ` : preview ? `
            <div class="meta-row">
              <div class="muted">Selected guide</div>
              <div>${escapeHtml(preview.filename || '')}</div>
            </div>
          ` : ''}
        </div>
      </aside>
    `;
  }

  function renderCurrentView() {
    if (appState.view === 'runner') return renderRunnerView();
    if (appState.view === 'summary') return renderSummaryView();
    if (appState.view === 'feedbacks') return renderFeedbacksView();
    if (appState.view === 'feedback-detail') return renderFeedbackDetailView();
    return renderStartView();
  }

  function renderStartView() {
    const guide = appState.guideMap[appState.startForm.level];
    const guideDetails = appState.guideDetails[appState.startForm.level];
    const preview = guideDetails ? SessionModel.buildGuidePreview(guideDetails) : null;

    return `
      <section class="panel stack">
        <div class="page-header">
          <div>
            <p class="eyebrow">Start Session</p>
            <h2>Open a guided interview</h2>
          </div>
        </div>

        <div class="hero-grid">
          <div class="card stack">
            <div class="field">
              <label for="candidateName">Candidate name</label>
              <input id="candidateName" data-bind="start-candidate" value="${escapeAttribute(appState.startForm.candidateName)}" placeholder="Jane Doe">
            </div>
            <div class="field">
              <label for="interviewerName">Interviewer name</label>
              <input id="interviewerName" data-bind="start-interviewer" value="${escapeAttribute(appState.startForm.interviewerName)}" placeholder="Alex Reviewer">
            </div>
            <div class="field">
              <label for="candidateLevel">Candidate level</label>
              <select id="candidateLevel" data-bind="start-level">
                ${appState.guides.map((item) => `<option value="${escapeAttribute(item.level)}" ${item.level === appState.startForm.level ? 'selected' : ''}>${escapeHtml(item.level)}</option>`).join('')}
              </select>
            </div>
            <div class="action-row">
              <button class="primary" data-action="start-session">Start interview</button>
            </div>
          </div>

          <div class="card stack">
            <h3>Guide preview</h3>
            ${preview ? `
              <div class="note-list">
                <div class="note-item"><strong>Guide</strong><br>${escapeHtml(guide.title || guide.filename)}</div>
                <div class="note-item"><strong>Source file</strong><br><span class="code">${escapeHtml(preview.filename)}</span></div>
                <div class="note-item"><strong>Duration</strong><br>${escapeHtml(preview.duration || 'Not specified')}</div>
                <div class="note-item"><strong>Mandatory blocks</strong><br>${preview.mandatoryBlocks}</div>
                <div class="note-item"><strong>Optional blocks</strong><br>${preview.optionalBlocks}</div>
              </div>
            ` : '<div class="empty-state">Select a level to preview its guide.</div>'}
          </div>
        </div>
      </section>
    `;
  }

  function renderRunnerView() {
    if (!appState.session) {
      return '<section class="panel"><div class="empty-state">Start a session first.</div></section>';
    }

    const step = getCurrentStep();
    const data = getStepData(step);
    const response = findResponseByStep(step);
    const navigation = AppState.buildRunnerNavigation(appState, findResponseByStep);
    const areaLabel = AreaLabels.getRunnerAreaLabel(step, data);
    const isLastStep = appState.currentStepIndex === appState.runnerSteps.length - 1;
    const nextLabel = step?.phaseType === 'technical' && isEndOfBlock(step)
      ? (isLastStep ? 'Complete interview' : 'Complete block & next')
      : (isLastStep ? 'Complete interview' : 'Next');

    return `
      <section class="panel stack">
        <div class="page-header">
          <div>
            <p class="eyebrow">Interview Runner</p>
            <h2>${escapeHtml(appState.session.candidateName)} — ${escapeHtml(appState.session.level)}</h2>
            <p class="muted">${escapeHtml(step?.phaseTitle || 'No step')} • <span class="progress">Step ${appState.currentStepIndex + 1} / ${appState.runnerSteps.length}</span></p>
          </div>
          ${areaLabel ? `<div class="chip ok">${escapeHtml(areaLabel)}</div>` : ''}
        </div>

        ${renderRunnerCompactNav(navigation, step, data)}

        <div class="card stack">
          ${renderStepCard(step, data, response)}
          <div class="action-row">
            <button data-action="runner-prev" ${appState.currentStepIndex === 0 ? 'disabled' : ''}>Previous</button>
            ${response ? '<button class="ghost" data-action="runner-skip">Skip</button>' : ''}
            <button class="primary" data-action="${isLastStep ? 'open-summary' : 'runner-next'}">${escapeHtml(nextLabel)}</button>
          </div>
        </div>
      </section>
    `;
  }

  function renderRunnerCompactNav(navigation, step, data) {
    const activePhase = navigation.activePhase;
    const activeBlockTitle = data?.block?.title ?? step?.blockTitle ?? 'Current block';

    return `
      <div class="runner-compact-nav">
        <div class="runner-compact-summary">
          ${activePhase ? `<span class="chip">${escapeHtml(activePhase.title)}</span>` : ''}
          ${step?.phaseType === 'technical' ? `<span class="chip">${escapeHtml(activeBlockTitle)}</span>` : ''}
          ${activePhase ? `<span class="chip">${activePhase.completed}/${activePhase.total} completed</span>` : ''}
        </div>
        <div class="runner-compact-row">
          <span class="runner-compact-label">Phases</span>
          <div class="runner-compact-chip-list">
            ${navigation.phaseSummaries.map((phase) => `
              <button
                class="compact-nav-button ${phase.active ? 'active' : ''}"
                data-action="jump-step"
                data-step-index="${phase.firstStepIndex}"
                title="${escapeAttribute(`${phase.title} — ${phase.completed}/${phase.total} completed`)}"
              >
                ${escapeHtml(phase.title)}
              </button>
            `).join('')}
          </div>
        </div>
        ${navigation.activeBlockSteps.length > 0 ? `
          <div class="runner-compact-row">
            <span class="runner-compact-label">Questions</span>
            <div class="runner-compact-chip-list">
              ${navigation.activeBlockSteps.map((item, index) => {
                const blockResponse = appState.session.responses.technical[item.itemId];
                return `
                  <button
                    class="compact-nav-button compact-question-chip ${item.stepIndex === appState.currentStepIndex ? 'active' : ''} ${compactStatusClass(blockResponse?.status)}"
                    data-action="jump-step"
                    data-step-index="${item.stepIndex}"
                    title="${escapeAttribute(`${item.itemId} — ${blockResponse?.status || 'pending'}`)}"
                  >
                    Q${index + 1}
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function compactStatusClass(status) {
    return {
      completed: 'is-completed',
      skipped: 'is-skipped',
      needs_follow_up: 'is-follow-up',
      pending: 'is-pending',
    }[status || 'pending'] || 'is-pending';
  }

  function renderStepCard(step, data, response) {
    if (!step || !data) {
      return '<div class="empty-state">No interview step available.</div>';
    }

    if (step.phaseType === 'technical') {
      return `
        <div class="pill-row">
          <span class="chip">${escapeHtml(data.block.title)}</span>
          <span class="chip">${escapeHtml(data.block.obligation)}</span>
          <span class="chip">${escapeHtml(data.block.expected || 'Expected n/a')}</span>
          <span class="chip">${escapeHtml(data.block.timeBudget || '')}</span>
        </div>
        <div class="question">${escapeHtml(data.item.question)}</div>
        <div class="field-row">
          <div class="field">
            <label>Status</label>
            ${renderStatusSelect(response?.status, 'runner-status')}
          </div>
          <div class="field">
            <label>Answer level</label>
            ${renderScoreSelect(response?.score, 'runner-score')}
          </div>
        </div>
        <div class="field">
          <label>Comment</label>
          <textarea data-bind="runner-comment" placeholder="Add interviewer notes...">${escapeHtml(response?.comment || '')}</textarea>
        </div>
        <div class="stack">
          <div>
            <h4>Model answer</h4>
            <div class="rich-text">${formatParagraphs(data.item.modelAnswer)}</div>
          </div>
          <div>
            <h4>Follow-ups</h4>
            <ul class="criteria-list">${(data.item.followUps || []).map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
          </div>
          <div class="hero-grid">
            <div>
              <h4>Strong signals</h4>
              <ul class="criteria-list">${(data.item.strongSignals || []).map((item) => `<li>${escapeHtml(stripBulletPrefix(item))}</li>`).join('')}</ul>
            </div>
            <div>
              <h4>Weak signals</h4>
              <ul class="criteria-list">${(data.item.weakSignals || []).map((item) => `<li>${escapeHtml(stripBulletPrefix(item))}</li>`).join('')}</ul>
            </div>
          </div>
        </div>
      `;
    }

    if (step.phaseType === 'practical') {
      return `
        <div class="pill-row">
          <span class="chip">${escapeHtml(data.item.title)}</span>
          <span class="chip">${escapeHtml(data.item.timeBudget || '')}</span>
          <span class="chip">${escapeHtml(data.item.primaryArea || '')}</span>
        </div>
        <div class="question">${escapeHtml(data.item.title)}</div>
        <div class="rich-text">${formatParagraphs(data.item.prompt)}</div>
        <div class="field-row">
          <div class="field">
            <label>Status</label>
            ${renderStatusSelect(response?.status, 'runner-status')}
          </div>
          <div class="field">
            <label>Answer level</label>
            ${renderScoreSelect(response?.score, 'runner-score')}
          </div>
        </div>
        <div class="field">
          <label>Comment</label>
          <textarea data-bind="runner-comment" placeholder="Solution quality, trade-offs, debugging notes...">${escapeHtml(response?.comment || '')}</textarea>
        </div>
        <div>
          <h4>Evaluation criteria</h4>
          <ul class="criteria-list">${(data.item.evaluationCriteria || []).map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
        </div>
      `;
    }

    if (step.phaseType === 'behavioral' || step.phaseType === 'ice_breakers') {
      const responseTypeLabel = step.phaseType === 'behavioral' ? 'Behavioral response' : 'Ice-breaker response';
      const patterns = step.phaseType === 'behavioral'
        ? `
          <div class="hero-grid">
            <div>
              <h4>Good patterns</h4>
              <ul class="criteria-list">${(data.item.goodPatterns || []).map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
            </div>
            <div>
              <h4>Weak patterns</h4>
              <ul class="criteria-list">${(data.item.weakPatterns || []).map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
            </div>
          </div>
        `
        : `
          <div class="hero-grid">
            <div class="note-item"><strong>Purpose</strong><br>${escapeHtml(data.item.purpose || '')}</div>
            <div class="note-item"><strong>Interviewer tip</strong><br>${escapeHtml(data.item.interviewerTip || '')}</div>
          </div>
        `;

      return `
        <div class="question">${escapeHtml(data.item.question)}</div>
        ${patterns}
        <div class="field">
          <label>Status</label>
          ${renderStatusSelect(response?.status, 'runner-status')}
        </div>
        <div class="field">
          <label>${responseTypeLabel} notes</label>
          <textarea data-bind="runner-comment" placeholder="Capture examples, communication signals, ownership, risks...">${escapeHtml(response?.comment || '')}</textarea>
        </div>
      `;
    }

    return `
      <div class="question">Wrap-up</div>
      <div class="rich-text">${formatParagraphs(data.item.content)}</div>
    `;
  }

  function renderSummaryView() {
    if (!appState.session) {
      return '<section class="panel"><div class="empty-state">Start a session first.</div></section>';
    }

    const payload = SessionModel.buildFeedbackPayload(appState.session, {
      completedAtIso: new Date().toISOString(),
      durationSeconds: getElapsedSeconds(),
    });
    const guide = appState.session.guide;
    const assessment = guide.assessmentTemplate || {};

    return `
      <section class="panel stack">
        <div class="page-header">
          <div>
            <p class="eyebrow">Summary</p>
            <h2>${escapeHtml(appState.session.candidateName)} — feedback draft</h2>
            <p class="muted">This summary auto-saves into <span class="code">feedbacks\\</span> as soon as you open it.</p>
          </div>
          ${renderSaveStatus()}
        </div>

        <div class="summary-grid">
          <div class="card stack">
            <h3>Area scores</h3>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr><th>Area</th><th>Expected</th><th>Score</th><th>Answered</th></tr>
                </thead>
                <tbody>
                  ${payload.areas.map((area) => `
                    <tr class="${appState.summaryExpandedAreaId === area.id ? 'summary-row-open' : ''}">
                      <td>
                        <button class="table-row-button" data-action="toggle-summary-area" data-area-id="${escapeAttribute(area.id)}" aria-expanded="${appState.summaryExpandedAreaId === area.id ? 'true' : 'false'}">
                          <span>${escapeHtml(area.title || area.id)}</span>
                          <span class="disclosure-icon" aria-hidden="true">${DisclosureUtils.getDisclosureIcon(appState.summaryExpandedAreaId === area.id)}</span>
                        </button>
                      </td>
                      <td>${escapeHtml(area.expected || '—')}</td>
                      <td>${area.score === null ? '<span class="chip warn">Not enough data</span>' : area.score}</td>
                      <td>${area.questions.filter((item) => item.status === 'completed').length} / ${area.questions.length}</td>
                    </tr>
                    ${appState.summaryExpandedAreaId === area.id ? `
                      <tr class="summary-detail-row">
                        <td colspan="4">${renderSummaryAreaDetails(area)}</td>
                      </tr>
                    ` : ''}
                  `).join('')}
                </tbody>
              </table>
            </div>
            <div class="note-item">
              <strong>Threshold reference</strong><br>
              ${escapeHtml(assessment.thresholdReference?.notes || 'No numeric threshold in the guide.')}
            </div>
          </div>

          <div class="card stack">
            <h3>Decision fields</h3>
            <div class="field-row">
              ${renderSoftSkillFields(appState.session.summary.softSkills, 'summary-soft-skill')}
            </div>
            ${renderLevelSpecificScoreFields(appState.session.summary.levelSpecificScores, 'summary-level-score')}
            <div class="field">
              <label>Recommendation</label>
              <select data-bind="summary-recommendation">
                ${(assessment.recommendationOptions || []).map((option) => `<option value="${escapeAttribute(option)}" ${option === appState.session.summary.recommendation ? 'selected' : ''}>${escapeHtml(option)}</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label>Hire decision</label>
              <select data-bind="summary-hire-decision">
                ${(assessment.hireDecisionOptions || ['Hire', 'No Hire', 'On Hold']).map((option) => `<option value="${escapeAttribute(option)}" ${option === appState.session.summary.hireDecision ? 'selected' : ''}>${escapeHtml(option)}</option>`).join('')}
              </select>
            </div>
          </div>
        </div>

        <div class="summary-grid">
          <div class="card stack">
            <h3>Notes</h3>
            ${renderNotesEditor(appState.session.summary.notes, 'summary-note')}
            ${renderNotesEditor(appState.session.summary.levelSpecificNotes, 'summary-level-note')}
          </div>
          <div class="card stack">
            <h3>Save</h3>
            <div class="note-list">
              <div class="note-item"><strong>Filename</strong><br>${escapeHtml(appState.session.savedFilename || 'Pending first save')}</div>
              <div class="note-item"><strong>Duration</strong><br>${formatElapsed(getElapsedSeconds())}</div>
            </div>
            <div class="action-row">
              <button data-action="back-to-runner">Back to interview</button>
              <button class="primary" data-action="save-summary">Save changes</button>
              <button class="ghost" data-action="start-new-session">Start new session</button>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderFeedbacksView() {
    const filtered = FeedbackUtils.filterFeedbackItems(appState.feedbacks, appState.feedbackFilters);

    return `
      <section class="panel stack">
        <div class="page-header">
          <div>
            <p class="eyebrow">Past Feedbacks</p>
            <h2>Browse saved interview results</h2>
          </div>
          <div class="action-row">
            <button data-action="refresh-feedbacks">Refresh</button>
          </div>
        </div>

        <div class="card stack">
          <div class="filters-grid">
            <div class="field">
              <label>Search</label>
              <input data-bind="feedback-search" value="${escapeAttribute(appState.feedbackFilters.search)}" placeholder="Candidate, interviewer, file...">
            </div>
            <div class="field">
              <label>Level</label>
              <select data-bind="feedback-level">
                <option value="all">All levels</option>
                ${appState.guides.map((guide) => `<option value="${escapeAttribute(guide.level)}" ${guide.level === appState.feedbackFilters.level ? 'selected' : ''}>${escapeHtml(guide.level)}</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label>State</label>
              <select data-bind="feedback-state">
                <option value="all" ${appState.feedbackFilters.state === 'all' ? 'selected' : ''}>All</option>
                <option value="valid" ${appState.feedbackFilters.state === 'valid' ? 'selected' : ''}>Valid only</option>
                <option value="malformed" ${appState.feedbackFilters.state === 'malformed' ? 'selected' : ''}>Malformed only</option>
              </select>
            </div>
          </div>
        </div>

        <div class="feedback-list">
          ${filtered.length === 0 ? '<div class="empty-state">No feedback files match the current filters.</div>' : filtered.map((item) => `
            <div class="feedback-item">
              <div class="pill-row">
                <span class="chip ${item.malformed ? 'bad' : 'ok'}">${item.malformed ? 'Malformed' : 'Valid'}</span>
                ${item.level ? `<span class="chip">${escapeHtml(item.level)}</span>` : ''}
              </div>
              <h3>${escapeHtml(item.candidateName || item.filename)}</h3>
              <p class="muted">${escapeHtml(item.filename)}</p>
              <p class="muted">Interviewer: ${escapeHtml(item.interviewerName || '—')} • Date: ${escapeHtml(item.interviewDate || '—')}</p>
              ${item.error ? `<p class="muted">${escapeHtml(item.error)}</p>` : ''}
              <div class="action-row">
                <button data-action="open-feedback" data-filename="${escapeAttribute(item.filename)}">Open</button>
                ${item.malformed ? '' : `<button class="primary" data-action="edit-feedback" data-filename="${escapeAttribute(item.filename)}">Edit</button>`}
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  }

  function renderFeedbackDetailView() {
    const detail = appState.feedbackDetail;
    if (!detail) {
      return '<section class="panel"><div class="empty-state">Select a feedback file first.</div></section>';
    }

    if (detail.malformed) {
      return `
        <section class="panel stack">
          <div class="page-header">
            <div>
              <p class="eyebrow">Feedback Detail</p>
              <h2>${escapeHtml(detail.filename)}</h2>
            </div>
            <button data-action="back-feedbacks">Back</button>
          </div>
          <div class="save-status error">
            This file is malformed and cannot be edited safely. Error: ${escapeHtml(detail.error || 'Unknown error')}
          </div>
        </section>
      `;
    }

    const data = detail.data;

    return `
      <section class="panel stack">
        <div class="page-header">
          <div>
            <p class="eyebrow">Feedback Detail</p>
            <h2>${escapeHtml(data.candidateName)} — ${escapeHtml(data.level)}</h2>
            <p class="muted"><span class="code">${escapeHtml(detail.filename)}</span></p>
          </div>
          <div class="action-row">
            <button data-action="back-feedbacks">Back</button>
            ${detail.editable ? '<button class="primary" data-action="save-feedback-detail">Save overwrite</button>' : ''}
          </div>
        </div>

        ${renderSaveStatus()}

        <div class="feedback-detail-grid">
          <div class="card stack">
            <h3>Area summary</h3>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr><th>Area</th><th>Expected</th><th>Score</th></tr>
                </thead>
                <tbody>
                  ${(data.areas || []).map((area) => `
                    <tr class="${appState.feedbackExpandedAreaId === area.id ? 'summary-row-open' : ''}">
                      <td>
                        <button class="table-row-button" data-action="toggle-feedback-area" data-area-id="${escapeAttribute(area.id)}" aria-expanded="${appState.feedbackExpandedAreaId === area.id ? 'true' : 'false'}">
                          <span>${escapeHtml(area.title || area.id)}</span>
                          <span class="disclosure-icon" aria-hidden="true">${DisclosureUtils.getDisclosureIcon(appState.feedbackExpandedAreaId === area.id)}</span>
                        </button>
                      </td>
                      <td>${escapeHtml(area.expected || '—')}</td>
                      <td>${area.score === null ? '—' : area.score}</td>
                    </tr>
                    ${appState.feedbackExpandedAreaId === area.id ? `
                      <tr class="summary-detail-row">
                        <td colspan="3">${renderSummaryAreaDetails(area)}</td>
                      </tr>
                    ` : ''}
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="card stack">
            <h3>Decision fields</h3>
            <div class="field-row">
              ${renderSoftSkillFields(data.softSkills || {}, 'feedback-soft-skill', !detail.editable)}
            </div>
            ${renderLevelSpecificScoreFields(data.levelSpecificScores || {}, 'feedback-level-score', !detail.editable)}
            <div class="field">
              <label>Recommendation</label>
              ${detail.editable ? `
                <input data-bind="feedback-recommendation" value="${escapeAttribute(data.recommendation || '')}">
              ` : `<div class="note-item">${escapeHtml(data.recommendation || '—')}</div>`}
            </div>
            <div class="field">
              <label>Hire decision</label>
              ${detail.editable ? `
                <input data-bind="feedback-hire-decision" value="${escapeAttribute(data.hireDecision || '')}">
              ` : `<div class="note-item">${escapeHtml(data.hireDecision || '—')}</div>`}
            </div>
          </div>
        </div>

        <div class="feedback-detail-grid">
          <div class="card stack">
            <h3>Notes</h3>
            ${renderNotesEditor(data.notes || {}, 'feedback-note', !detail.editable)}
            ${renderNotesEditor(data.levelSpecificNotes || {}, 'feedback-level-note', !detail.editable)}
          </div>

          <div class="card stack">
            <h3>Responses</h3>
            <div class="response-list">
              ${renderResponseCollection('Ice-breakers', data.responses?.icebreakers)}
              ${renderResponseCollection('Practical tasks', data.responses?.practicalTasks)}
              ${renderResponseCollection('Behavioral questions', data.responses?.behavioralQuestions)}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderResponseCollection(title, items) {
    const list = items || [];
    return `
      <div class="response-item">
        <strong>${escapeHtml(title)}</strong>
        ${list.length === 0 ? '<p class="muted">No items recorded.</p>' : `
          <ul>
            ${list.map((item) => `<li><strong>${escapeHtml(item.id)}</strong> — ${escapeHtml(item.status || 'pending')}${item.score ? ` • score ${item.score}` : ''}${item.comment ? ` • ${escapeHtml(item.comment)}` : ''}</li>`).join('')}
          </ul>
        `}
      </div>
    `;
  }

  function renderSoftSkillFields(values, binding, readOnly = false) {
    return ['communication', 'problemSolving', 'cultureFit'].map((key) => `
      <div class="field">
        <label>${escapeHtml(humanizeKey(key))}</label>
        ${readOnly ? `<div class="note-item">${values[key] ?? '—'}</div>` : renderScoreSelect(values[key], binding, key)}
      </div>
    `).join('');
  }

  function renderLevelSpecificScoreFields(values, binding, readOnly = false) {
    const keys = Object.keys(values || {});
    if (keys.length === 0) return '';

    return `
      <div class="field-row">
        ${keys.map((key) => `
          <div class="field">
            <label>${escapeHtml(humanizeKey(key))}</label>
            ${readOnly ? `<div class="note-item">${values[key] ?? '—'}</div>` : renderScoreSelect(values[key], binding, key)}
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderNotesEditor(values, binding, readOnly = false) {
    const keys = Object.keys(values || {});
    if (keys.length === 0) return '';

    return keys.map((key) => `
      <div class="field">
        <label>${escapeHtml(humanizeKey(key))}</label>
        ${readOnly
          ? `<div class="note-item">${escapeHtml(values[key] || '—')}</div>`
          : `<textarea data-bind="${binding}" data-key="${escapeAttribute(key)}">${escapeHtml(values[key] || '')}</textarea>`}
      </div>
    `).join('');
  }

  function renderSaveStatus() {
    if (!appState.saveStatus) return '';
    return `<div class="save-status ${appState.saveStatus.type}">${escapeHtml(appState.saveStatus.message)}</div>`;
  }

  function renderStatusSelect(value, binding) {
    return `
      <select data-bind="${binding}">
        ${STATUS_OPTIONS.map((option) => `<option value="${option.value}" ${option.value === value ? 'selected' : ''}>${escapeHtml(option.label)}</option>`).join('')}
      </select>
    `;
  }

  function renderScoreSelect(value, binding, key) {
    return `
      <select data-bind="${binding}" ${key ? `data-key="${escapeAttribute(key)}"` : ''}>
        ${SCORE_OPTIONS.map((option) => `<option value="${option.value}" ${String(value ?? '') === option.value ? 'selected' : ''}>${escapeHtml(option.label)}</option>`).join('')}
      </select>
    `;
  }

  function summarizeRunnerPhases() {
    const byPhase = new Map();

    appState.runnerSteps.forEach((step, index) => {
      if (!byPhase.has(step.phaseId)) {
        byPhase.set(step.phaseId, {
          title: step.phaseTitle,
          total: 0,
          completed: 0,
          firstStepIndex: index,
          active: false,
        });
      }

      const phase = byPhase.get(step.phaseId);
      phase.total += 1;
      if (index === appState.currentStepIndex) {
        phase.active = true;
      }

      const response = findResponseByStep(step);
      if (!response || response.status === 'completed') {
        phase.completed += 1;
      }
    });

    return [...byPhase.values()];
  }

  function isEndOfBlock(step) {
    const index = appState.currentStepIndex;
    const next = appState.runnerSteps[index + 1];
    return !next || next.blockId !== step.blockId;
  }

  function viewLabel(view) {
    return {
      start: 'Start session',
      runner: 'Interview runner',
      summary: 'Summary',
      feedbacks: 'Past feedbacks',
      'feedback-detail': 'Feedback detail',
    }[view] || view;
  }

  function getElapsedSeconds() {
    if (!appState.session?.startedAt) return 0;
    return Math.max(0, Math.round((Date.now() - new Date(appState.session.startedAt).getTime()) / 1000));
  }

  async function fetchJson(url, options) {
    const response = await fetch(url, options);
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(payload.error || `Request failed: ${response.status}`);
    }

    return payload;
  }

  async function ensureGuideDetails(level) {
    if (!level || appState.guideDetails[level]) {
      return appState.guideDetails[level];
    }

    const guide = await fetchJson(`/api/guides/${encodeURIComponent(level.toLowerCase())}`);
    appState.guideDetails[level] = guide;
    return guide;
  }

  function updateLiveTimers() {
    const value = formatElapsed(getElapsedSeconds());
    document.querySelectorAll('.js-live-timer').forEach((element) => {
      element.textContent = value;
    });
  }

  function formatElapsed(totalSeconds) {
    const hours = Math.floor(totalSeconds / 3600).toString().padStart(2, '0');
    const minutes = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0');
    const seconds = Math.floor(totalSeconds % 60).toString().padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
  }

  function formatParagraphs(text) {
    if (!text) return '<p class="muted">No additional content.</p>';
    return text
      .split(/\n{2,}/)
      .map((chunk) => `<p>${escapeHtml(chunk).replace(/\n/g, '<br>')}</p>`)
      .join('');
  }

  function humanizeKey(key) {
    return String(key)
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (value) => value.toUpperCase());
  }

  function stripBulletPrefix(value) {
    return String(value).replace(/^[-•]\s*/, '');
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escapeAttribute(value) {
    return escapeHtml(value);
  }

  function renderSummaryAreaDetails(area) {
    return `
      <div class="response-list">
        ${area.questions.map((item) => `
          <div class="response-item">
            <div class="pill-row">
              <span class="chip">${escapeHtml(item.typeLabel || item.kind || 'Item')}</span>
              <span class="chip">${escapeHtml(item.status || 'pending')}</span>
              <span class="chip">${item.score === null || item.score === undefined ? 'Not scored' : `Score ${item.score}`}</span>
            </div>
            <strong>${escapeHtml(item.label || item.id)}</strong>
            ${item.comment ? `<p class="muted">${escapeHtml(item.comment)}</p>` : '<p class="muted">No comment</p>'}
          </div>
        `).join('')}
      </div>
    `;
  }
})();
