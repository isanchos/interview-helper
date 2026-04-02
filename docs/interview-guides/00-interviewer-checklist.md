# Java Technical Interview Guide — Universal Interviewer Checklist

---

## Section 1 — Pre-Interview Checklist

### Day Before

- [ ] Read candidate's resume and note: current role, years of experience, Java frameworks mentioned, any notable projects or achievements
- [ ] Open the appropriate level guide (Junior / Middle / Senior / Lead / Architect)
- [ ] Select 2–3 practical tasks from Phase 3 that match the candidate's claimed experience
- [ ] Prepare coding environment (if needed): shared IDE, Google Colab, or agreed coding tool
- [ ] Review the scoring template in Phase 6 so you know what you're evaluating

### 30 Minutes Before

- [ ] Set interview timer / calendar block
- [ ] Have the guide open in a separate tab/window
- [ ] Prepare note-taking template (candidate name, date, area-by-area notes section)
- [ ] Confirm interview mode: video / in-person / phone
- [ ] Test screen sharing if you plan to show code tasks

---

## Section 2 — During Interview Checklist

### Opening (Phase 1)

- [ ] Introduce yourself and explain the interview format (~1 min)
- [ ] Let candidate know: "I'll take notes throughout — please don't be distracted by that"
- [ ] Start timer
- [ ] Ask 2–3 ice-breaker questions — note communication style and vocabulary

### Technical Deep Dive (Phase 2)

- [ ] For each knowledge area: note the score (1–6) **immediately after the block**, don't wait until the end
- [ ] If candidate gives a weak answer: ask one follow-up before marking as weak (give them a chance to recover)
- [ ] If candidate is clearly exceeding expectations: skip remaining easy questions in the area, go deeper with follow-ups
- [ ] Watch time — if running over on one area, skip optional areas first
- [ ] Do **NOT** give hints or solve problems for the candidate
- [ ] It's OK to say "let's move on" if stuck for >2 min

### Practical Task (Phase 3)

- [ ] Read the task aloud clearly, then give candidate 30 seconds to read it themselves
- [ ] Say: "Please think out loud as you work — I'm interested in your reasoning, not just the answer"
- [ ] If candidate is completely stuck after 3 min: ask "where are you getting stuck?" — clarify the task, not the solution
- [ ] Note approach, not just correctness

### Behavioral (Phase 4)

- [ ] Listen for: specific examples (STAR pattern), ownership language ("I did" not "we did"), lessons learned
- [ ] If answer is vague: prompt with "Can you give me a specific example?"

### Wrap-Up (Phase 5)

- [ ] Leave at least 3 minutes for candidate questions
- [ ] Note quality of candidate's questions — it signals level of strategic thinking

---

## Section 3 — Post-Interview Checklist

- [ ] Complete Phase 6 scoring template **within 30 minutes** of interview ending (memory fades)
- [ ] Write justification text — minimum 2–3 sentences explaining the hire/no-hire decision
- [ ] Note any red flags observed (be specific: "couldn't explain @Transactional propagation", not "weak on Spring")
- [ ] Note standout strengths (be specific)
- [ ] If borderline: flag for calibration with a second interviewer before submitting
- [ ] Submit feedback within 24 hours

---

## Section 4 — Common Interviewer Mistakes to Avoid

- ❌ **Leading questions**: "You know about SOLID, right?" → ✅ "Can you explain SOLID principles?"
- ❌ **Solving the task**: Jumping in when candidate is stuck → ✅ Asking where they're stuck, then clarifying the problem statement only
- ❌ **Spending too long on one area**: Fascinating discussion on GC but no time for Architecture → ✅ Stick to time boxes
- ❌ **Over-weighting communication style**: Quiet candidate = weak candidate → ✅ Score on technical content; note communication separately
- ❌ **Inconsistent bar**: Asking Junior-level questions to a Senior candidate → ✅ Use the correct level guide
- ❌ **Not taking notes during the interview**: Filling in score template from memory 2 hours later → ✅ Score each area immediately after finishing it
- ❌ **Asking hypotheticals only**: "What would you do if..." → ✅ Mix with "Tell me about a time when..."

---

## Section 5 — Candidate-Friendly Phrases

### When Encouraging Without Giving Answers

- "Take your time — there's no rush."
- "Think out loud — I'm interested in your approach."
- "You're on the right track — keep going."
- "Let's come back to this if we have time — let's move to the next area."
- "That's a valid approach — is there another way you could solve this?"

### When Redirecting

- "Thanks for that. Let's shift to [next area] — we have about X minutes left."
- "Interesting perspective. I'd like to dig into a different area now."

### When Candidate Is Stuck

- "What part of the problem is unclear?"
- "What would you need to know to make progress?"
- "What's the first thing you'd try, even if it's not perfect?"

---

## Section 6 — Quick Reference: Interview Duration & Question Budget

| Level | Total Time | Technical Block | Practical | Behavioral | Questions |
|---|---|---|---|---|---|
| **Junior** | 60 min | 35 min | 10 min | 5 min | 27+ |
| **Middle** | 75 min | 50 min | 15 min | 5 min | 35+ |
| **Senior** | 90 min | 60 min | 20 min | 7 min | 38+ |
| **Lead** | 90 min | 65 min | 20 min | 8 min | 38+ |
| **Architect** | 90 min | 60 min | 25 min | 8 min | 30+ |

---

## Section 7 — Scoring Quick Reference

Fill in area scores (1–6) during the interview. Do not average until after the interview ends.

| # | Knowledge Area | Score (1–6) | Notes |
|---|---|---|---|
| 1 | Java Core | | |
| 2 | Frameworks & Spring | | |
| 3 | Architecture & Design | | |
| 4 | API Design | | |
| 5 | Data Storages | | |
| 6 | Testing | | |
| 7 | SW Dev Processes | | |
| 8 | Infrastructure | | |
| 9 | CI/CD | | |
| 10 | Modern VCS | | |
| | **Overall Average** | | |

> **Scoring scale:** 1 = Zero (never heard of it) → 6 = Expert (can design, compare, justify)

---

## Section 8 — Hire / No-Hire Decision Guide

### Decision Options

| Decision | Meaning |
|---|---|
| **Strong Hire** | Exceeds level expectations; mandatory avg well above threshold; proactive depth |
| **Hire** | Meets level expectations; mandatory avg at or above threshold; no critical gaps |
| **Borderline** | Close to threshold; one or two weak mandatory areas; needs calibration |
| **No Hire** | Below threshold; critical gaps in mandatory areas; would not be client-ready |
| **Hire at Lower Level** | Passed a lower level's bar clearly but did not reach the target level |

### Checklist Before Submitting Decision

- [ ] All mandatory areas for the target level have a score recorded
- [ ] The mandatory area average has been calculated
- [ ] No mandatory area is below the floor score for the level
- [ ] Additional signals (leadership, trade-off reasoning) noted where required
- [ ] Written justification is at least 2–3 sentences
- [ ] Red flags and standout strengths are documented with specific examples
- [ ] Borderline cases are flagged for second-interviewer calibration

---

## Section 9 — Interview Notes Template

Copy this block into your note-taking tool before each interview.

```
Candidate: ___________________________  Date: ____________
Level Targeted: ______________________  Interviewer: ______

--- Phase 1: Opening ---
Communication style:
Vocabulary level:

--- Phase 2: Technical Areas ---
Java Core (score: __ /6):

Frameworks & Spring (score: __ /6):

Architecture & Design (score: __ /6):

API Design (score: __ /6):

Data Storages (score: __ /6):

Testing (score: __ /6):

SW Dev Processes (score: __ /6):

Infrastructure (score: __ /6):

CI/CD (score: __ /6):

Modern VCS (score: __ /6):

--- Phase 3: Practical Task ---
Task used:
Approach taken:
Correctness:
Reasoning quality:

--- Phase 4: Behavioral ---
Notable examples:
Ownership signals:

--- Phase 5: Candidate Questions ---
Questions asked:
Strategic thinking signals:

--- Summary ---
Mandatory area average: __ /6
Decision: Strong Hire / Hire / Borderline / No Hire / Hire at Lower Level
Justification:
Red flags:
Standout strengths:
```
