# Java Technical Interview Guide — Master Comparison Reference

---

## Section 1 — Level Overview Table

| Property | Junior (TE04) | Middle (TE06) | Senior (TE08) | Lead (TE10) | Architect (TE12) |
|---|---|---|---|---|---|
| **Experience** | 0–2 years | 2–4 years | 4–7 years | 7–10 years | 10+ years |
| **Interview Duration** | 60 min | 75 min | 90 min | 90 min | 90 min |
| **Primary Focus** | Core knowledge, basic coding | Applied knowledge, testing | Trade-offs, system design | Team impact, process design | Org-level architecture, governance |
| **Total Questions (approx)** | 27+ | 35+ | 38+ | 38+ | 30+ |
| **Practical Task Type** | Basic coding / debugging | Feature implementation | System design snippet | Architecture decision | Cross-team architecture governance |

---

## Section 2 — Knowledge Area Obligation Matrix

> **Legend:** M = Mandatory, O = Optional, N = Not Required
> **Proficiency:** (Entry), (Average), (Good), (Expert)

| Knowledge Area | Junior (TE04) | Middle (TE06) | Senior (TE08) | Lead (TE10) | Architect (TE12) |
|---|---|---|---|---|---|
| **1. Java Core** | M (Average) | M (Average) | M (Good) | M (Expert) | O (Expert) |
| **2. Frameworks & Spring** | M (Average) | M (Average) | M (Good) | M (Expert) | O (Expert) |
| **3. Software Architecture & Design** | M (Entry) | M (Average) | M (Good) | M (Good) | M (Expert) |
| **4. API Design** | O (Entry) | M (Average) | M (Good) | M (Good) | M (Expert) |
| **5. Data Storages** | M (Entry) | M (Average) | M (Good) | M (Expert) | M (Expert) |
| **6. Testing** | M (Entry) | M (Average) | M (Good) | M (Expert) | M (Expert) |
| **7. Software Dev Processes** | O (Entry) | M (Entry) | M (Good) | M (Expert) | M (Expert) |
| **8. Infrastructure** | N | M (Entry) | M (Good) | M (Expert) | M (Expert) |
| **9. CI/CD** | N | O (Basic) | O (Entry) | M (Good) | M (Expert) |
| **10. Modern VCS** | M (Entry) | M (Average) | O (Good) | O (Expert) | O (Expert) |

---

## Section 3 — Proficiency Scale Reference

| Mark | Meaning | Candidate Outcome |
|---|---|---|
| **Zero** | Never heard of it | Won't pass client interview |
| **Basic** | Heard of it, knows theory | Will struggle, needs significant training |
| **Entry** | Limited practical use | May pass, needs some training |
| **Average** | Solid working knowledge | Ready for standard client interviews |
| **Good** | Deep understanding, explains trade-offs | Strong candidate |
| **Expert** | Can design, compare, justify approaches | Outstanding candidate |

---

## Section 4 — Scoring Thresholds per Level

| Level | Minimum Mandatory Avg (out of 6) | Floor per Mandatory Area | Additional Signals |
|---|---|---|---|
| **Junior** | ≥ 3.0 (Entry) | No mandatory area below 2 (Basic) | — |
| **Middle** | ≥ 3.5 | No mandatory area below 3 (Entry) | — |
| **Senior** | ≥ 4.5 | No mandatory area below 4 (Average) | — |
| **Lead** | ≥ 5.0 | No mandatory area below 4 (Average) | Leadership signals ≥ 3/5 |
| **Architect** | ≥ 5.5 | No mandatory area below 5 (Good) | Trade-off reasoning ≥ 4/5 |

---

## Section 5 — Key Differentiators Between Adjacent Levels

### Junior → Middle
1. **Applies knowledge in code** vs just reciting definitions — can write working code without heavy scaffolding.
2. **Writes tests without prompting** — considers test coverage as part of the solution, not an afterthought.
3. **Understands ACID, not just SQL syntax** — grasps transactional semantics and why they matter.
4. **Explains the "why"** behind framework choices — not just "we used Spring Boot because the team uses it."
5. **Aware of code quality signals** — can identify code smells and basic refactoring opportunities.

### Middle → Senior
1. **Explains trade-offs unprompted** — proactively surfaces pros/cons without being asked.
2. **Has designed systems, not just features** — can describe end-to-end design decisions they personally drove.
3. **Knows JVM internals** — GC strategies, classloading, memory model, not just syntax.
4. **Proactively considers failure modes** — asks "what happens when this fails?" before being prompted.
5. **Challenges requirements thoughtfully** — pushes back with data or reasoning, not just preference.

### Senior → Lead
1. **Talks about team impact, not just personal output** — measures success by what the team delivered.
2. **Sets up processes** — owns decisions about code review standards, branching strategy, CI pipelines.
3. **Makes architectural decisions with business justification** — links technical choices to delivery risk or cost.
4. **Mentors others** — can describe specific instances of growing a junior or mid-level engineer.
5. **Navigates ambiguity at the project level** — can scope and break down an unclear requirement into deliverables.

### Lead → Architect
1. **Thinks at org/multi-team level** — considers how choices in one team constrain or enable others.
2. **Quantifies trade-offs** — can express architectural decisions in terms of cost, latency, reliability numbers.
3. **Justifies decisions to non-technical stakeholders** — translates technical risk into business risk naturally.
4. **Has governed architecture across teams** — enforced standards, ran architecture review boards, or defined reference architectures.
5. **Anticipates evolution** — designs for change, not just current requirements; considers deprecation and migration paths.

---

## Section 6 — Recommended Question Depth per Area per Level

| Knowledge Area | Junior | Middle | Senior | Lead | Architect |
|---|---|---|---|---|---|
| **Java Core** | "Explain X" / "What is X?" | "How does X work?" / "Compare X and Y" | "When would you use X?" / "What are the trade-offs?" | "Design a system using X" / "Compare approaches A, B, C" | "Justify your choice of X given these constraints" |
| **Frameworks & Spring** | "What is Spring Boot?" / "What is DI?" | "How does Spring manage beans?" / "Compare @Component and @Bean" | "When would you bypass the container?" / "Trade-offs of AOP?" | "Design a Spring-based microservice mesh" | "How would you govern Spring standards across 8 teams?" |
| **Architecture & Design** | "What is a design pattern?" / "Explain MVC" | "How does layered architecture work?" / "Compare monolith vs microservices" | "When would you choose event-driven?" / "Trade-offs of CQRS?" | "Design an event-driven order system" / "Compare CQRS, Saga, and choreography" | "Justify your architecture given cost and latency constraints" |
| **API Design** | "What is REST?" / "What is an HTTP status code?" | "Compare REST and GraphQL" / "How does versioning work?" | "When would you use gRPC over REST?" / "Trade-offs of API gateways?" | "Design a public API with backward compatibility guarantees" | "How would you govern API contracts across teams?" |
| **Data Storages** | "What is a primary key?" / "What is normalization?" | "Compare SQL and NoSQL" / "How does indexing work?" | "When would you choose Cassandra over Postgres?" / "Trade-offs of denormalization?" | "Design a data layer for high write throughput" | "Justify a polyglot persistence strategy given these SLAs" |
| **Testing** | "What is a unit test?" / "What is a mock?" | "Compare unit vs integration tests" / "How does TDD work?" | "When would you write contract tests?" / "Trade-offs of E2E test suites?" | "Design a test strategy for a 10-service system" | "How would you govern test quality standards org-wide?" |
| **SW Dev Processes** | "What is Agile?" / "What is a sprint?" | "How do you handle technical debt?" / "Compare Scrum and Kanban" | "When does Scrum stop working?" / "Trade-offs of trunk-based dev?" | "Design a delivery process for a distributed team" | "How would you align delivery processes across 5 teams?" |
| **Infrastructure** | *(Not required)* | "What is a container?" / "What is a VM?" | "When would you use K8s?" / "Trade-offs of serverless?" | "Design infrastructure for a cloud-native app" | "Justify an infrastructure strategy across regions and cost constraints" |
| **CI/CD** | *(Not required)* | "What is a CI pipeline?" | "When would you use blue/green deployments?" | "Design a release pipeline for zero-downtime deploys" | "How would you govern deployment practices across an org?" |
| **Modern VCS** | "What is a branch?" / "What is a merge?" | "Compare Git Flow and trunk-based development" | "When would you choose mono-repo?" / "Trade-offs of feature flags?" | "Design a branching and release strategy for 5 parallel teams" | "How would you standardize VCS governance org-wide?" |

---

## Section 7 — Area Weight by Level

The following table shows the **relative interview time weight** (%) suggested for each area per level.
Adjust within ±5% based on candidate's background and time remaining.

| Knowledge Area | Junior | Middle | Senior | Lead | Architect |
|---|---|---|---|---|---|
| **Java Core** | 25% | 20% | 15% | 10% | 5% |
| **Frameworks & Spring** | 20% | 20% | 15% | 12% | 5% |
| **Architecture & Design** | 10% | 15% | 20% | 20% | 25% |
| **API Design** | 5% | 10% | 12% | 10% | 15% |
| **Data Storages** | 15% | 10% | 12% | 12% | 15% |
| **Testing** | 10% | 10% | 10% | 8% | 10% |
| **SW Dev Processes** | 5% | 5% | 8% | 12% | 10% |
| **Infrastructure** | — | 5% | 4% | 8% | 8% |
| **CI/CD** | — | 3% | 2% | 5% | 5% |
| **Modern VCS** | 10% | 7% | 2% | 3% | 2% |

---

## Section 8 — Instant Red Flags by Level

These signals should immediately trigger deeper probing or lower the area score.

### Junior
- Cannot explain the difference between `==` and `.equals()`
- Has never written a unit test
- Cannot describe what a constructor does
- Confuses `ArrayList` and `LinkedList` without any reasoning

### Middle
- Cannot explain `@Transactional` propagation levels
- Has never heard of the CAP theorem
- Cannot write a basic REST endpoint from memory
- Does not know what an index is in a relational database

### Senior
- Cannot explain JVM garbage collection basics
- Cannot describe any distributed system pattern (Circuit Breaker, Saga, etc.)
- Has never written an integration test
- Cannot articulate trade-offs between any two design choices

### Lead
- Describes all decisions as "the team decided" with no personal ownership
- Cannot describe how they handled a conflict over a technical decision
- Has no opinion on delivery process improvements
- Never set up or reviewed a CI/CD pipeline

### Architect
- Cannot justify a technology choice beyond "it's popular"
- Has never worked across more than one team's codebase
- Cannot describe an architecture they designed end-to-end
- Dismisses non-functional requirements (latency, cost, scalability) as secondary

---

## Section 9 — Useful Calibration Anchors

Use these anchors when unsure whether to score a 3 vs 4 or a 4 vs 5 in an area.

| Score | Anchor Description |
|---|---|
| **1 (Zero)** | Candidate cannot define the topic; blank or completely incorrect answer |
| **2 (Basic)** | Knows the term, can give a textbook definition, has never applied it |
| **3 (Entry)** | Has used it at least once in a real project; describes basic use case correctly |
| **4 (Average)** | Applies it regularly; knows the common pitfalls; can compare with an alternative |
| **5 (Good)** | Explains internal mechanics; surfaces trade-offs unprompted; has debugged it in production |
| **6 (Expert)** | Designed solutions using it; can teach it; argues for/against it in a given context with evidence |
