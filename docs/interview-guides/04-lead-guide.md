# Java Technical Interview Guide — Lead (TE10)

**Duration:** 1.5 hours | **Experience:** 6+ years | **Matrix Level:** TE10

---

## Phase 0 — Guide Header

### Interview Purpose
Validate that the candidate operates at a **technical leadership** level: strong Java and Spring depth, the ability to compare and justify architectural approaches, ownership of delivery quality, and the maturity to set up team processes rather than only solve isolated coding problems.

### Expected Competencies

| Knowledge Area | Obligation | Expected Proficiency |
|---|---|---|
| Java Core | Mandatory | Expert |
| Frameworks & Spring | Mandatory | Expert |
| Software Architecture & Design | Mandatory | Good |
| API Design | Mandatory | Good |
| Data Storages | Mandatory | Expert |
| Testing | Mandatory | Expert |
| Software Dev Processes | Mandatory | Expert |
| Infrastructure | Mandatory | Expert |
| CI/CD | Mandatory | Good |
| Modern VCS | Optional | Expert |

### Evaluation Criteria
- Compares multiple valid approaches and explains trade-offs clearly
- Designs solutions that account for scale, failure handling, and team ownership
- Connects technical choices to delivery process, quality, and business impact
- Shows leadership signals: mentoring, prioritization, calibration, decision framing
- Moves beyond theory into patterns they have applied in production

### Red Flags 🚩
1. 🚩 Defaults to a single preferred architecture for every problem without discussing constraints
2. 🚩 Describes technical leadership only as "I reviewed PRs" with no process or team impact
3. 🚩 Cannot explain trade-offs of deployment strategies, testing strategy, or infrastructure choices
4. 🚩 Treats technical debt as purely engineering concern with no prioritization framework
5. 🚩 Recommends microservices, event sourcing, or Kubernetes without naming failure modes or costs
6. 🚩 Cannot give examples of mentoring, onboarding, or raising the team's quality bar
7. 🚩 Uses Spring and Java deeply but has no view on how to structure codebases or teams around them

### Time Budget

| Phase | Activity | Time |
|---|---|---|
| Phase 1 | Opening & Ice-Breakers | 7 min |
| Phase 2 | Technical Deep Dive | 65 min |
| Phase 3 | Practical Tasks | 20 min |
| Phase 4 | Behavioral Questions | 8 min |
| Phase 5 | Wrap-Up | 5 min |
| Phase 6 | Assessment | Post-interview |

---

## Phase 1 — Opening & Ice-Breakers (7 min)

**Q1: Tell me about your current team setup and what technical decisions you personally own.**
- **Purpose:** Establish actual scope of influence versus title inflation
- **Interviewer tip:** Strong answers clarify team size, architecture scope, review responsibility, and delivery ownership

**Q2: What's the most impactful architectural or process change you've led in the past year?**
- **Purpose:** Surface leadership impact and change-management experience
- **Interviewer tip:** Look for measurable outcomes, not just technology names

**Q3: How do you balance shipping features with paying down technical debt?**
- **Purpose:** Warm up on prioritization and business framing
- **Interviewer tip:** Strong candidates explain a repeatable decision process, not a slogan

**Q4: How do you help junior and middle engineers grow on your team?**
- **Purpose:** Check mentoring mindset and quality culture
- **Interviewer tip:** Listen for specific mechanisms: review style, pair programming, ownership stretch, documentation

**Q5: What's one technical decision you pushed back on recently, and why?**
- **Purpose:** Assess judgment, influence, and communication under disagreement
- **Interviewer tip:** Good answers show nuance and stakeholder awareness, not ego

---

## Phase 2 — Technical Deep Dive (65 min)

---

### 2.1 Java Core [Mandatory | Expected: Expert | 10 min]

<!-- meta group:oop complexity:3 -->
**Q1: When would you use records, sealed classes, and pattern matching in modern Java? What problems do they solve?**

**Model Answer:** Records are best for immutable value carriers such as DTOs, events, and read models, where state matters more than identity. Sealed classes are useful when the domain has a closed set of variants and you want the compiler to help enforce exhaustive handling. Pattern matching reduces casting noise and makes type-driven branching easier to read. Together, they make illegal states harder to represent and domain code easier to maintain.

**Follow-up 1:** Where would records be a poor fit in an enterprise application?  
**Follow-up 2:** How do sealed hierarchies affect API evolution?

**✅ Strong signals:**
- Connects these features to domain modeling and correctness
- Knows records are shallowly immutable and not a good default for JPA entities

**⚠️ Weak signals:**
- Treats them as syntax sugar only
- Cannot name a production use case

---

<!-- meta group:oop complexity:4 -->
**Q2: How would you coach a team toward cleaner object-oriented design without slowing delivery?**

**Model Answer:** I would avoid a purity campaign and instead set a few high-leverage defaults: explicit naming, small focused classes, constructor injection, value objects for important concepts, and tests around domain rules. In reviews, I would explain why a design is easier to change, not just that it “looks cleaner.” I would also use examples, starter templates, and opportunistic refactoring during feature work so the team improves incrementally instead of pausing delivery for a style rewrite.

**Follow-up 1:** What design smells would you prioritize first?  
**Follow-up 2:** How do you stop “clean code” debates from becoming subjective?

**✅ Strong signals:**
- Balances code quality with delivery pressure
- Talks about coaching mechanisms, not just principles

**⚠️ Weak signals:**
- Recommends large refactoring campaigns without business framing
- Defines clean code only in terms of formatting

---

<!-- meta group:concurrency complexity:3 -->
**Q3: Compare approaches for solving a shared mutable state concurrency problem in Java.**

**Model Answer:** The choice depends on the invariant you must protect. For simple counters, atomics such as `AtomicLong` or `LongAdder` avoid coarse locking. For compound state changes, `synchronized` or `ReentrantLock` is safer because you need atomicity across multiple reads and writes. If possible, I would redesign to avoid shared mutable state entirely through immutability, partitioning, queues, or actor-like handoff. As a Lead, I want teams to optimize for correctness first and performance second.

**Follow-up 1:** When would you choose `LongAdder` over `AtomicLong`?  
**Follow-up 2:** When is `volatile` not enough?

**✅ Strong signals:**
- Starts from invariants and correctness
- Mentions redesigning away from shared mutable state

**⚠️ Weak signals:**
- Always chooses lock-free structures
- Focuses on benchmarks without correctness guarantees

---

<!-- meta group:concurrency complexity:4 -->
**Q4: What concurrency coding standards would you define for a Java team?**

**Model Answer:** I would set a few strict rules: avoid shared mutable state by default, document thread ownership and invariants, never mix blocking I/O into pools intended for CPU work, keep lock scope minimal, prefer higher-level concurrency utilities over ad hoc thread management, and require clear timeout, retry, and interruption handling. In reviews, I would insist that concurrency decisions be explicit because the hardest bugs here are invisible until production. Standards should reduce accidental complexity, not just list APIs.

**Follow-up 1:** Which concurrency mistakes would you fail a PR for immediately?  
**Follow-up 2:** How would you teach these standards to mid-level engineers?

**✅ Strong signals:**
- Defines standards in terms of failure prevention
- Thinks about reviewability and team habits

**⚠️ Weak signals:**
- Gives only API preferences with no rationale
- Has no opinion on thread-pool or timeout discipline

---

<!-- meta group:functional complexity:3 -->
**Q5: When would you choose reactive programming or WebFlux in Java, and what trade-offs come with it?**

**Model Answer:** I would choose reactive programming when the service is highly I/O-bound, concurrency is very high, and the team truly benefits from non-blocking end-to-end flow, for example with streaming, fan-out calls, or connection-heavy gateways. The trade-offs are steeper debugging, more complex control flow, harder onboarding, and real pain if blocking libraries leak into the model. For many services, plain Spring MVC with virtual threads or well-managed thread pools is simpler and good enough. The decision should be workload-driven, not trend-driven.

**Follow-up 1:** What signs suggest WebFlux would be unnecessary complexity?  
**Follow-up 2:** How do you stop teams from mixing blocking and reactive code unsafely?

**✅ Strong signals:**
- Grounds the choice in workload and ecosystem fit
- Understands that simpler synchronous models often win

**⚠️ Weak signals:**
- Recommends reactive by default
- Cannot name operational or debugging costs

---

<!-- meta group:jvm complexity:4 -->
**Q6: What are realistic use cases for a custom ClassLoader, and what are the risks?**

**Model Answer:** A custom `ClassLoader` makes sense for plugin systems, runtime module isolation, script engines, or tooling that must load multiple dependency versions safely. The risks are class identity problems, memory leaks from lingering references, much harder debugging, and security concerns. In most business systems I would avoid it unless runtime extensibility is a real product requirement. It is a powerful tool with a very high complexity cost.

**Follow-up 1:** How can classloader leaks happen in long-running JVMs?  
**Follow-up 2:** When is a plugin registry or modular monolith a better choice?

**✅ Strong signals:**
- Knows plugin isolation is the main real use case
- Understands class identity and leak risks

**⚠️ Weak signals:**
- Treats custom classloading as normal application technique
- Cannot name operational failure modes

---

<!-- meta group:jvm complexity:4 -->
**Q7: How would you set JVM memory options for a containerised Java service running in Kubernetes?**

**Model Answer:** I would tune memory with container limits in mind rather than pretending the JVM owns the whole node. That means reserving headroom for metaspace, thread stacks, direct buffers, and native memory; setting sensible heap percentages or explicit heap bounds; and aligning them with Kubernetes requests and limits so the pod is not OOM-killed unexpectedly. I would also watch allocation rate, GC pauses, RSS, and container restarts before changing flags. The goal is predictable behavior under orchestration, not just a large heap.

**Follow-up 1:** Why can a pod hit OOM even when heap usage looks fine?  
**Follow-up 2:** How would you standardize JVM options across many services?

**✅ Strong signals:**
- Understands heap is only part of container memory
- Connects JVM settings to Kubernetes limits and observability

**⚠️ Weak signals:**
- Sets `-Xmx` close to container limit with no headroom
- Has no plan for standardization or measurement

---

<!-- meta group:jvm complexity:4 -->
**Q8: How do you approach JVM tuning for high-throughput versus low-latency services?**

**Model Answer:** I start from SLOs and workload shape, not from a list of flags. For throughput-oriented jobs, I accept longer pauses if overall work completed per CPU is better. For low-latency APIs, I optimize for predictable tail latency and watch allocation rate, pause time, safepoints, and object churn before tuning. I would fix obvious application-level issues first, because tuning cannot rescue poor allocation patterns or slow downstream systems.

**Follow-up 1:** What GC metrics belong on a team dashboard?  
**Follow-up 2:** How do you avoid cargo-cult JVM tuning?

**✅ Strong signals:**
- Distinguishes throughput from latency optimization
- Uses observability before tuning

**⚠️ Weak signals:**
- Starts with random JVM flags
- Cannot name the metrics to watch first

---

### 2.2 Frameworks & Spring [Mandatory | Expected: Expert | 8 min]

<!-- meta group:spring-boot complexity:3 -->
**Q1: Compare XML configuration, annotations, and Java Config in Spring. What are the trade-offs in real projects?**

**Model Answer:** XML is explicit and centralised, which can help in large legacy systems, but it is verbose and detached from code. Annotation-based configuration is ergonomic and fast for most teams, but it can make behavior too implicit as applications grow. Java Config is a strong middle ground because it keeps wiring in code and supports conditionals and tests cleanly. In practice, I prefer annotation scanning plus Java Config for anything important enough to deserve explicitness.

**Follow-up 1:** What signals tell you a Boot app has become too implicit?  
**Follow-up 2:** How would you migrate an XML-heavy system gradually?

**✅ Strong signals:**
- Evaluates approaches through maintainability and team comprehension
- Can talk about migration, not only greenfield preference

**⚠️ Weak signals:**
- Declares one style obsolete without nuance
- Ignores how hidden wiring affects teams

---

<!-- meta group:spring-boot complexity:4 -->
**Q2: What dependency-injection conventions would you standardize for a Spring team?**

**Model Answer:** I would standardize constructor injection, explicit interfaces where boundaries matter, minimal field injection, clear bean naming only when needed, and limited use of framework magic that hides dependencies. I would also define when `@Configuration` + `@Bean` is preferred over component scanning, especially for infrastructure and third-party clients. The aim is to make service construction obvious and testable so engineers can understand object graphs without running the app mentally.

**Follow-up 1:** When is setter injection acceptable?  
**Follow-up 2:** What review comments signal the dependency graph is becoming unhealthy?

**✅ Strong signals:**
- Treats DI as a readability and testability concern
- Wants explicit, reviewable construction patterns

**⚠️ Weak signals:**
- Sees DI style as cosmetic
- Has no team-level standard beyond “use Spring”

---

<!-- meta group:security complexity:4 -->
**Q3: Explain Spring Security’s filter-chain model and where custom authentication belongs.**

**Model Answer:** Spring Security intercepts requests before controllers using an ordered filter chain. Authentication should live in dedicated filters, providers, and handlers that populate the `SecurityContext`, not in controller methods or business services. As a Lead, I care about secure defaults around exception mapping, token validation, auditability, and test coverage so teams are not rebuilding security differently in each service.

**Follow-up 1:** What mistakes do teams make when adding JWT auth to Spring?  
**Follow-up 2:** How would you test authorization rules cleanly?

**✅ Strong signals:**
- Understands filter ordering and responsibility boundaries
- Keeps authentication out of business logic

**⚠️ Weak signals:**
- Implements auth checks in controllers
- Cannot explain where `SecurityContext` is populated

---

<!-- meta group:security complexity:4 -->
**Q4: How would you design Spring security defaults so new services start secure by default?**

**Model Answer:** I would provide shared defaults for authentication, authorization, audit logging, error shape, token validation, and secure actuator exposure, ideally through starter code or a thin internal starter. The defaults must be visible and overridable, with strong tests and documentation. Good platform security reduces local variation while still allowing service-specific rules where needed. The goal is to make the safe path the easy path.

**Follow-up 1:** What should never be hidden inside shared security auto-configuration?  
**Follow-up 2:** How do you roll out a stricter default without breaking many services?

**✅ Strong signals:**
- Thinks about reusable security posture across teams
- Balances standardization with transparency

**⚠️ Weak signals:**
- Wants every service to hand-roll auth setup
- Hides critical policy in opaque shared code

---

<!-- meta group:spring-boot complexity:3 -->
**Q5: Given a new service requirement, how would you propose a Spring-based solution structure?**

**Model Answer:** I would start from boundaries: API, application orchestration, domain rules, persistence, and external integrations. Controllers should stay thin, cross-cutting concerns should be centralized, and infrastructure concerns should not leak everywhere. For the team, I want a small reference structure that is easy to copy and easy to evolve, not a giant architecture diagram nobody follows.

**Follow-up 1:** When would you modularize inside one Spring Boot service?  
**Follow-up 2:** What belongs in a service template versus the service itself?

**✅ Strong signals:**
- Moves from class structure to team repeatability
- Keeps cross-cutting concerns standardized

**⚠️ Weak signals:**
- Answers only with folders and annotations
- Has no opinion on conventions

---

<!-- meta group:spring-boot complexity:4 -->
**Q6: How do you debug and govern Spring Boot auto-configuration when applications become too implicit?**

**Model Answer:** I would use condition reports, startup diagnostics, focused integration tests, and explicit configuration classes for important infrastructure. If behavior surprises teams repeatedly, that is a signal to reduce magic, not just improve debugging. Governance means deciding what may be auto-configured globally versus what must stay visible in service code. Hidden convenience is good only until it hides risk.

**Follow-up 1:** What tooling helps you understand why a bean was or was not created?  
**Follow-up 2:** What symptoms show Boot convention has gone too far?

**✅ Strong signals:**
- Knows how to investigate conditional bean behavior
- Treats implicit wiring as a design trade-off

**⚠️ Weak signals:**
- Accepts mysterious startup behavior as normal
- Cannot explain how to make hidden configuration visible

---

<!-- meta group:spring-boot complexity:4 -->
**Q7: When would you create a custom Spring Boot starter, and what belongs in it?**

**Model Answer:** A custom starter is justified when several services need the same opinionated infrastructure setup: logging, tracing, metrics, security defaults, HTTP clients, or resilience configuration. It should provide auto-configuration, sane defaults, conditional beans, configuration properties, and documentation of extension points. It should not contain business logic or become a dumping ground for unrelated utilities.

**Follow-up 1:** What risks come with an overgrown internal starter?  
**Follow-up 2:** How would you version breaking changes?

**✅ Strong signals:**
- Sees the starter as team enablement, not just code reuse
- Understands transparency and rollout discipline

**⚠️ Weak signals:**
- Puts arbitrary shared code into the starter
- Cannot say when the abstraction becomes harmful

---

<!-- meta group:spring-boot complexity:5 -->
**Q8: When would you use a shared library, a custom starter, or a platform template for Spring services?**

**Model Answer:** I use a shared library for explicit code reuse, a starter for opinionated infrastructure defaults, and a platform template for project scaffolding and repository conventions. The mistake is trying to solve all three problems with one artifact. At scale, I want each mechanism to have a clear purpose so teams know whether they are importing behavior, receiving defaults, or bootstrapping a new service. That separation keeps the platform helpful instead of turning it into a framework trap.

**Follow-up 1:** What problems appear when teams over-centralize Spring conventions?  
**Follow-up 2:** How would you retire one of these shared assets safely?

**✅ Strong signals:**
- Distinguishes reuse, defaults, and scaffolding clearly
- Thinks about scale and platform governance

**⚠️ Weak signals:**
- Treats starter, library, and template as interchangeable
- Wants one internal framework to solve everything

---

### 2.3 Software Architecture & Design [Mandatory | Expected: Good | 10 min]

<!-- meta group:principles complexity:3 -->
**Q1: What are Architectural Decision Records (ADRs), and why do they matter?**

**Model Answer:** ADRs are short records of a decision, its context, alternatives, and consequences. They matter because teams change, systems evolve, and future engineers need to understand why something exists, not just what exists. Good ADRs are short, discoverable, and superseded when a decision changes.

**Follow-up 1:** What makes an ADR useless in practice?  
**Follow-up 2:** When do you need a fuller design doc instead?

**✅ Strong signals:**
- Values decision context over document volume
- Understands ADR lifecycle and discoverability

**⚠️ Weak signals:**
- Treats ADRs as bureaucracy
- Cannot distinguish them from general documentation

---

<!-- meta group:principles complexity:4 -->
**Q2: How should Conway’s Law influence the way you design services and teams?**

**Model Answer:** Conway’s Law means systems tend to mirror communication structures. If teams are forced to coordinate constantly, service boundaries are probably wrong or ownership is unclear. As a Lead, I would use it both diagnostically and proactively: shape team boundaries around domains that can move semi-independently, and avoid architectures that require unrealistic cross-team synchronization. Good architecture is partly an organizational design problem.

**Follow-up 1:** When can reorganizing teams be more useful than reorganizing code?  
**Follow-up 2:** What risks come from misaligned team and service boundaries?

**✅ Strong signals:**
- Connects architecture with communication and ownership
- Treats org design as part of technical design

**⚠️ Weak signals:**
- Knows the phrase but cannot apply it
- Discusses services without any team model

---

<!-- meta group:patterns complexity:4 -->
**Q3: Explain event sourcing and compare it with a traditional CRUD model.**

**Model Answer:** Event sourcing stores the sequence of domain events instead of only the latest state. That gives strong auditability, replay, and temporal analysis, but it also adds projection pipelines, schema evolution issues, and operational cost. I would choose it only where history is itself a core business asset, not as a default modernization pattern.

**Follow-up 1:** How do you evolve event schemas safely?  
**Follow-up 2:** What would make you reject event sourcing?

**✅ Strong signals:**
- Balances benefits with operating cost
- Knows when not to use it

**⚠️ Weak signals:**
- Recommends it by default
- Cannot explain projections or replay

---

<!-- meta group:patterns complexity:4 -->
**Q4: What problem does CQRS solve, and when is it worth the added complexity?**

**Model Answer:** CQRS separates command and query models so write-side rules and read-side optimization can evolve independently. It is worth it when read and write concerns are materially different in scale, shape, or consistency needs. The cost is eventual consistency, more moving parts, and more complex debugging, so I would use it only when that asymmetry is real.

**Follow-up 1:** How would you explain eventual consistency to stakeholders?  
**Follow-up 2:** What is the difference between partial separation and full CQRS?

**✅ Strong signals:**
- Distinguishes lightweight separation from full pattern adoption
- Talks honestly about added complexity

**⚠️ Weak signals:**
- Treats CQRS as a buzzword paired with event sourcing
- Cannot say what problem it solves

---

<!-- meta group:patterns complexity:4 -->
**Q5: What should a Lead set up for observability on a new service from day one?**

**Model Answer:** At minimum: structured logs with correlation IDs, latency and error metrics, tracing across service calls, clear ownership metadata, health endpoints, dashboards, alerts tied to SLOs, and a runbook. Observability is not just tooling; it is making the service diagnosable by any engineer during an incident. If the team cannot answer “what is broken and where?” quickly, observability is incomplete.

**Follow-up 1:** Which alerts should page immediately?  
**Follow-up 2:** How do you stop over-logging and under-logging?

**✅ Strong signals:**
- Names concrete artifacts, not just vendors
- Connects observability to incident response

**⚠️ Weak signals:**
- Says “use Grafana/ELK” and stops there
- Has no view on alert quality or ownership

---

<!-- meta group:patterns complexity:5 -->
**Q6: What are architectural fitness functions, and how would you use them on a real team?**

**Model Answer:** Fitness functions are executable or repeatable checks that verify architectural qualities over time, such as dependency rules, latency budgets, security requirements, or service ownership boundaries. They matter because architecture decays unless expectations are enforced continuously. I would use them sparingly on the most important qualities and integrate them into CI, dashboards, or review gates so the architecture is governed by evidence rather than memory.

**Follow-up 1:** What makes a fitness function too abstract to be useful?  
**Follow-up 2:** Give an example for a microservice platform.

**✅ Strong signals:**
- Understands architecture governance as continuous verification
- Can turn a principle into an observable check

**⚠️ Weak signals:**
- Treats fitness functions as documentation only
- Cannot name a concrete example

---

<!-- meta group:distributed complexity:4 -->
**Q7: How do you choose between synchronous and asynchronous integration between services?**

**Model Answer:** I choose synchronous calls when the caller needs an immediate answer and the dependency can meet the latency and availability expectations. I choose asynchronous integration when decoupling, buffering, fan-out, or resilience matters more than immediate consistency. The key trade-off is not just transport but failure mode: sync couples runtime availability; async shifts complexity into retries, ordering, and eventual consistency.

**Follow-up 1:** What business flows are dangerous to make synchronous?  
**Follow-up 2:** How do you explain async lag to non-engineers?

**✅ Strong signals:**
- Frames the decision around failure modes and user expectations
- Understands that async is not “free decoupling”

**⚠️ Weak signals:**
- Chooses async for everything
- Thinks sync vs async is mainly a technology preference

---

<!-- meta group:distributed complexity:4 -->
**Q8: How would you migrate a monolith toward microservices, and what risks would you watch closely?**

**Model Answer:** I would start by identifying the business and delivery pain worth fixing: release bottlenecks, ownership confusion, scale hotspots, or reliability issues. Then I would extract boundaries incrementally, usually with a strangler approach, keeping data ownership and observability explicit. The major risks are distributed complexity, unclear service boundaries, duplicated logic, and creating more team coordination cost than value. Migration is justified only if the operating model improves.

**Follow-up 1:** What would make you keep the monolith and improve it instead?  
**Follow-up 2:** How do you choose the first extraction candidate?

**✅ Strong signals:**
- Avoids big-bang rewrite thinking
- Talks about organizational and operational risks, not only code movement

**⚠️ Weak signals:**
- Equates modernization with microservices automatically
- Has no plan for incremental extraction

---

<!-- meta group:distributed complexity:4 -->
**Q9: Compare saga orchestration and choreography in microservices.**

**Model Answer:** Choreography keeps services reacting to events without a central coordinator, which can reduce direct coupling but makes the workflow harder to see and debug as it grows. Orchestration centralizes flow control, which improves visibility, retries, and compensation handling, but adds a workflow component that must be governed carefully. I prefer choreography for small, loosely coupled flows and orchestration for business-critical workflows where clarity and operability matter more.

**Follow-up 1:** When does choreography become too implicit?  
**Follow-up 2:** What must be true for compensation to be safe?

**✅ Strong signals:**
- Talks about operability, not just coupling
- Understands compensation and workflow visibility

**⚠️ Weak signals:**
- Chooses choreography only because it sounds decoupled
- Cannot explain compensation

---

<!-- meta group:distributed complexity:5 -->
**Q10: How would you govern APIs and architectural consistency across more than 10 teams?**

**Model Answer:** I would avoid a central approval bottleneck and instead define standards, reusable templates, review paths for high-impact changes, and automated checks for naming, versioning, security, and observability. Platform teams can provide guidance and tooling, but domain teams still need ownership. Governance should create consistency where it matters most while leaving room for local decisions. If every architectural decision needs a committee, governance has become drag.

**Follow-up 1:** What should be enforced automatically versus reviewed manually?  
**Follow-up 2:** How do you handle a team that repeatedly ignores standards?

**✅ Strong signals:**
- Balances consistency with team autonomy
- Talks about templates and automation, not only meetings

**⚠️ Weak signals:**
- Wants architecture controlled purely through approvals
- Has no strategy for scaling governance

---

### 2.4 API Design [Mandatory | Expected: Good | 10 min]

<!-- meta group:design complexity:3 -->
**Q1: Design an API for two related entities in a CQRS-style service. How would you structure it?**

**Model Answer:** I would keep the external API understandable and RESTful while separating write and read concerns internally. For example, commands create or change `Project` and `Task`, while queries serve denormalized views such as task lists by project or status. The design should make business rules explicit on writes and keep the read side free to optimize for query shape, caching, or projections.

**Follow-up 1:** How would you explain read-model lag to a product manager?  
**Follow-up 2:** When would you avoid CQRS here?

**✅ Strong signals:**
- Separates API shape from internal implementation
- Understands consistency trade-offs

**⚠️ Weak signals:**
- Thinks CQRS means abandoning REST
- Cannot explain eventual consistency to users

---

<!-- meta group:design complexity:4 -->
**Q2: How do you evolve a live API without breaking clients?**

**Model Answer:** I start with additive change by default, clear deprecation notices, compatibility checks, and telemetry on real usage. Breaking changes need a migration path, a communication plan, and usually a sunset date tied to actual consumer adoption data. For internal APIs, contract tests help catch accidental breaks; for public APIs, documentation and release notes matter just as much.

**Follow-up 1:** What changes are breaking even if JSON looks similar?  
**Follow-up 2:** How would you enforce compatibility checks in CI?

**✅ Strong signals:**
- Treats API evolution as product management plus engineering
- Mentions telemetry and contracts, not only version numbers

**⚠️ Weak signals:**
- Says “just publish v2”
- Cannot define a breaking change clearly

---

<!-- meta group:design complexity:4 -->
**Q3: What deprecation policy would you set across teams for internal and external APIs?**

**Model Answer:** I would define explicit states such as active, deprecated, sunset scheduled, and removed, with minimum notice windows, migration guidance, and ownership for communication. The policy should be backed by usage telemetry and contract checks so deprecation is evidence-based rather than guesswork. Across teams, consistency matters because consumers should know exactly what deprecation means wherever they integrate.

**Follow-up 1:** What should happen if a critical client misses the migration deadline?  
**Follow-up 2:** Which parts of the policy belong in tooling?

**✅ Strong signals:**
- Thinks in lifecycle policy, not ad hoc warnings
- Connects deprecation to observability and ownership

**⚠️ Weak signals:**
- Has no timeline or enforcement model
- Treats deprecation as only a documentation note

---

<!-- meta group:design complexity:4 -->
**Q4: How would an internal developer portal or Backstage-style catalog improve API discoverability and governance?**

**Model Answer:** A portal helps teams find service ownership, API docs, lifecycle status, runbooks, dependencies, and standards in one place. Its value is not just convenience; it reduces tribal knowledge and makes governance practical because teams can actually discover what exists. I would only call it successful if metadata stays current automatically and engineers use it during real work.

**Follow-up 1:** What metadata is essential on day one?  
**Follow-up 2:** How do you stop it from becoming stale documentation?

**✅ Strong signals:**
- Focuses on discoverability, ownership, and automation
- Understands tooling must fit real workflows

**⚠️ Weak signals:**
- Sees it as a documentation vanity project
- Cannot say what problem it solves beyond “catalogue things”

---

<!-- meta group:patterns complexity:4 -->
**Q5: What problem does an API gateway solve, and when does it become harmful?**

**Model Answer:** A gateway is useful for edge concerns such as auth, TLS, rate limiting, routing, and sometimes request aggregation. It becomes harmful when business logic, orchestration, and domain-specific transformation accumulate there until it turns into a brittle central bottleneck. I want the gateway to simplify the edge, not become a second application layer.

**Follow-up 1:** What belongs in a BFF instead of a generic gateway?  
**Follow-up 2:** How would you monitor a gateway as a critical dependency?

**✅ Strong signals:**
- Distinguishes edge concerns from domain logic
- Understands ownership and bottleneck risk

**⚠️ Weak signals:**
- Wants all orchestration in the gateway
- Cannot explain why centralization can become harmful

---

<!-- meta group:patterns complexity:4 -->
**Q6: When is an API gateway useful, and when is it simply overkill?**

**Model Answer:** It is useful when many clients need a stable edge, cross-cutting policies must be centralized, or you need controlled exposure of multiple internal services. It is overkill when one or two simple clients can call a well-bounded service directly and the gateway adds latency, another deployment unit, and an extra team dependency without meaningful value. The right answer depends on client diversity, security model, and change frequency at the edge.

**Follow-up 1:** What signals tell you a gateway is solving a real problem?  
**Follow-up 2:** When would direct client-to-service access be acceptable?

**✅ Strong signals:**
- Evaluates gateway need through actual client and policy complexity
- Avoids gateway-by-default thinking

**⚠️ Weak signals:**
- Treats a gateway as mandatory architecture furniture
- Cannot name the cost of the extra hop and ownership layer

---

<!-- meta group:rest-basics complexity:4 -->
**Q7: REST vs gRPC for internal service calls — what drives your choice?**

**Model Answer:** I decide based on contract strictness, performance, debugging ergonomics, streaming needs, and team familiarity. gRPC is strong when latency, throughput, and schema discipline matter enough to justify the tooling. REST is simpler to inspect and often easier for mixed-skill teams. Many systems sensibly use both: REST at the edge and gRPC for selected internal paths.

**Follow-up 1:** What operational costs of gRPC are often underestimated?  
**Follow-up 2:** How would you document internal gRPC APIs for many teams?

**✅ Strong signals:**
- Balances technical and organizational trade-offs
- Avoids one-size-fits-all answers

**⚠️ Weak signals:**
- Chooses by trendiness
- Cannot explain what strong schemas change in practice

---

<!-- meta group:rest-basics complexity:4 -->
**Q8: What API security model would you choose for internal microservices?**

**Model Answer:** I would start with strong service identity, authenticated service-to-service traffic, least-privilege authorization, secret rotation, and consistent auditability. The exact mechanism can vary — mTLS, signed tokens, workload identity, gateway-enforced policies — but the important part is that identity and authorization are explicit and standardized. Internal does not mean trusted; internal means the blast radius is larger if you get it wrong.

**Follow-up 1:** When is mTLS helpful, and what does it not solve by itself?  
**Follow-up 2:** How would you phase this model into an existing platform?

**✅ Strong signals:**
- Treats internal traffic as security-relevant
- Thinks about identity, authz, and operations together

**⚠️ Weak signals:**
- Says internal services can trust the network
- Discusses only token format with no policy model

---

### 2.5 Data Storages [Mandatory | Expected: Expert | 10 min]

<!-- meta group:relational complexity:4 -->
**Q1: Suggest a data storage strategy for a system with high write volume and complex read queries.**

**Model Answer:** I would separate write and read concerns instead of forcing one datastore to be equally good at both. PostgreSQL or another relational store may still be the write-side source of truth if transactions matter, while a denormalized read model or search/analytics store can serve complex queries. The key question is whether the asymmetry is large enough to justify polyglot persistence and the operational cost that comes with it.

**Follow-up 1:** What failure modes appear when the read model lags?  
**Follow-up 2:** How would you explain the added complexity to stakeholders?

**✅ Strong signals:**
- Separates read and write optimization clearly
- Discusses operational cost, not just technology choice

**⚠️ Weak signals:**
- Defaults to NoSQL because write volume is high
- Cannot explain why one store may not fit both workloads

---

<!-- meta group:relational complexity:4 -->
**Q2: How would you design relational tables for a domain with orders, payments, and shipments?**

**Model Answer:** I would model clear boundaries such as `orders`, `order_items`, `payments`, and `shipments`, with constraints that reflect real business rules: foreign keys where appropriate, uniqueness where required, and explicit lifecycle states. I would also think about audit history and status transitions early, because those are often more important than the initial table list. Good schema design protects invariants and leaves room for future service boundaries.

**Follow-up 1:** What data would you denormalize, if any?  
**Follow-up 2:** How would you model status history versus current status?

**✅ Strong signals:**
- Talks about constraints and lifecycle, not just tables
- Connects schema choices to future maintainability

**⚠️ Weak signals:**
- Draws tables with no integrity rules
- Ignores audit and state-history needs

---

<!-- meta group:relational complexity:5 -->
**Q3: How would you design a database access layer that works for today’s system and for future scale?**

**Model Answer:** I would keep business logic out of repositories, make transaction boundaries explicit in the service layer, and design read paths separately when query shape starts diverging from write concerns. I also want access patterns observable: slow queries, N+1 risks, connection pool health, and query ownership should all be visible. The layer should be simple enough for current work but structured so high-value paths can later move to tailored SQL, projections, caching, or separate read stores without rewriting the domain.

**Follow-up 1:** What signs show the current repository abstraction is leaking?  
**Follow-up 2:** How would you avoid overengineering the access layer too early?

**✅ Strong signals:**
- Designs for evolvability without premature abstraction
- Connects code structure to operational visibility

**⚠️ Weak signals:**
- Hides all data access behind a generic abstraction “for flexibility”
- Cannot say how scale changes query strategy

---

<!-- meta group:transactions complexity:4 -->
**Q4: How do you approach transaction management across microservices? Compare 2PC and saga-based approaches.**

**Model Answer:** Two-phase commit gives stronger coordination but at a very high cost in coupling and operational fragility. In most microservice systems I prefer sagas with local transactions, idempotency, retries, and compensating actions, because they fit distributed reality better. The hard part is not naming the pattern; it is making failure and recovery behavior explicit and diagnosable.

**Follow-up 1:** What business flows make compensation hard or unsafe?  
**Follow-up 2:** How do you make distributed workflows diagnosable?

**✅ Strong signals:**
- Understands why 2PC is usually unattractive
- Talks about idempotency and compensations concretely

**⚠️ Weak signals:**
- Suggests 2PC casually across services
- Cannot explain compensating actions

---

<!-- meta group:transactions complexity:4 -->
**Q5: What JPA or ORM standards would you define for a team to avoid common performance problems?**

**Model Answer:** I would standardize fetch strategy discipline, prohibit accidental lazy-loading in serialization paths, require explicit query methods for important reads, limit entity graphs to clear cases, and make transaction boundaries visible. I would also expect regular inspection of SQL, not blind trust in repository methods. Team standards matter here because many ORM performance bugs are individually small and collectively expensive.

**Follow-up 1:** Which JPA anti-patterns would you flag in review immediately?  
**Follow-up 2:** How do you teach engineers to reason from SQL, not annotations alone?

**✅ Strong signals:**
- Understands N+1, transaction scope, and hidden query costs
- Frames ORM usage as a team discipline issue

**⚠️ Weak signals:**
- Assumes JPA defaults are usually optimal
- Cannot connect code structure to generated SQL behavior

---

<!-- meta group:caching complexity:4 -->
**Q6: How would you design a distributed caching strategy across microservices?**

**Model Answer:** I would start by being explicit about what problem the cache solves: latency, read amplification, cost, or resilience. Then I would define ownership, TTL strategy, invalidation approach, fallback behavior, and observability. Shared caches can help, but they also create coupling and consistency problems, so I prefer caches that are clearly tied to specific read paths and whose failure mode the service can survive.

**Follow-up 1:** When is cache invalidation event-driven instead of TTL-based?  
**Follow-up 2:** What metrics would tell you the cache is hurting more than helping?

**✅ Strong signals:**
- Treats caching as a design choice with failure modes
- Talks about ownership, invalidation, and observability

**⚠️ Weak signals:**
- Recommends “just add Redis”
- Has no plan for stale data or cache failure

---

<!-- meta group:nosql complexity:4 -->
**Q7: When would you adopt a NoSQL store alongside PostgreSQL, and how would you govern that choice?**

**Model Answer:** I would add NoSQL only when its access model clearly solves a real problem better than relational design can: document-heavy aggregates, very high key-value throughput, flexible sparse records, or query patterns unsuited to SQL. Governance matters because polyglot persistence increases operational load, backup complexity, and skills requirements. The decision should come with ownership, data lifecycle rules, and an exit story if the store stops paying for itself.

**Follow-up 1:** What would count as weak justification for adding NoSQL?  
**Follow-up 2:** How do you stop teams from choosing stores by novelty?

**✅ Strong signals:**
- Demands a workload-driven reason for new storage types
- Connects store choice to governance and ownership

**⚠️ Weak signals:**
- Frames NoSQL as modern and relational as old
- Ignores operational and skills cost

---

<!-- meta group:nosql complexity:4 -->
**Q8: Compare horizontal and vertical sharding strategies. When would you choose each?**

**Model Answer:** Horizontal sharding partitions rows across nodes by a key, which helps scale but complicates joins, rebalancing, and hot-partition handling. Vertical sharding separates by domain or function, which often aligns better with team ownership and service boundaries. I usually prefer vertical separation first and only introduce horizontal sharding when scale and access patterns justify the added complexity.

**Follow-up 1:** What makes a shard key good or bad?  
**Follow-up 2:** How do you handle cross-shard aggregation?

**✅ Strong signals:**
- Connects sharding to access patterns and ownership
- Understands hot partitions and rebalance cost

**⚠️ Weak signals:**
- Treats sharding as a generic performance fix
- Cannot explain operational trade-offs

---

### 2.6 Testing [Mandatory | Expected: Expert | 8 min]

<!-- meta group:design complexity:4 -->
**Q1: Propose a testing strategy for a new microservice from scratch.**

**Model Answer:** I would build a layered strategy: fast unit tests for domain logic, integration tests where persistence or messaging behavior matters, API-level tests for validation and contracts, and a small number of end-to-end flows for confidence at the boundary. I would define what must pass before merge, what belongs in CI, and where performance or contract testing is required. The goal is fast feedback with enough realism where it matters.

**Follow-up 1:** What would you avoid testing end-to-end?  
**Follow-up 2:** How do you keep the strategy from becoming dogma?

**✅ Strong signals:**
- Thinks in layers and feedback loops
- Connects strategy to team expectations and CI

**⚠️ Weak signals:**
- Defaults to only unit tests or only E2E tests
- Has no view on governance

---

<!-- meta group:design complexity:4 -->
**Q2: How would you define a testing strategy for a team of eight engineers so it stays consistent across services?**

**Model Answer:** I would define shared expectations by risk level, not one rigid checklist for every change. That means common defaults for unit, integration, contract, and smoke coverage; repository examples; CI stages; and review criteria. I would also measure flakiness, pipeline time, escaped defects, and refactor confidence so the strategy can improve instead of becoming tribal lore.

**Follow-up 1:** What would you standardize centrally versus leave to teams?  
**Follow-up 2:** How do you correct drift between teams?

**✅ Strong signals:**
- Treats testing as a team system, not individual preference
- Uses metrics and examples to reinforce consistency

**⚠️ Weak signals:**
- Relies on vague expectations
- Has no mechanism to keep multiple teams aligned

---

<!-- meta group:design complexity:4 -->
**Q3: How would you introduce TDD to a team without turning it into performative ceremony?**

**Model Answer:** I would introduce TDD where feedback is most valuable first: tricky domain logic, edge-case-heavy code, and modules with weak test coverage. I would teach it through examples, pairing, and review support instead of mandating it for every line of code. The purpose is better design and faster feedback, not dogmatic red-green theatre. If the practice slows the team everywhere, it is being applied without judgment.

**Follow-up 1:** Where is strict TDD a poor fit?  
**Follow-up 2:** How would you tell whether adoption is helping?

**✅ Strong signals:**
- Sees TDD as a tool, not an ideology badge
- Talks about coaching and selective rollout

**⚠️ Weak signals:**
- Wants blanket enforcement with no context
- Cannot say what good TDD changes in design quality

---

<!-- meta group:design complexity:4 -->
**Q4: How would you build and communicate a testing pyramid for a team?**

**Model Answer:** I would make it concrete through repository templates, CI stages, and examples rather than a diagram alone. Most tests should be fast and local; progressively fewer tests should depend on larger environments. I would also watch for imbalance signals such as slow pipelines, flaky end-to-end suites, or low confidence in refactors. The pyramid is useful only if it changes behavior.

**Follow-up 1:** When would you intentionally deviate from the pyramid?  
**Follow-up 2:** How do you help a team addicted to slow E2E tests?

**✅ Strong signals:**
- Understands enablement matters more than theory
- Uses pipeline symptoms as feedback

**⚠️ Weak signals:**
- Knows the diagram but not how to operationalize it
- Cannot shift team habits

---

<!-- meta group:integration complexity:4 -->
**Q5: What problem does contract testing solve, and when is it worth the effort?**

**Model Answer:** Contract testing reduces integration risk by verifying that providers still satisfy consumer expectations without requiring full end-to-end environments for every change. It is worth it when multiple teams evolve services independently and accidental breaking changes are expensive. It complements integration testing; it does not replace real environment validation.

**Follow-up 1:** How does contract testing complement integration tests?  
**Follow-up 2:** What process failures make contract suites decay?

**✅ Strong signals:**
- Understands consumer-provider value clearly
- Knows contracts are organizationally sensitive

**⚠️ Weak signals:**
- Confuses contracts with E2E tests
- Treats contracts as a silver bullet

---

<!-- meta group:integration complexity:4 -->
**Q6: How would you manage test environments and test data for several microservices owned by different teams?**

**Model Answer:** I would avoid depending on one giant shared environment for every change. Instead, I want a mix of local/in-memory tests, ephemeral or on-demand integration environments for key paths, and clear data seeding or contract fixtures that are reproducible. Shared environments still matter for some flows, but if all confidence depends on them, feedback becomes slow and brittle.

**Follow-up 1:** What data should be synthetic versus production-like?  
**Follow-up 2:** How do you reduce test flakiness caused by shared environments?

**✅ Strong signals:**
- Designs environment strategy around feedback speed and determinism
- Understands data management is part of testing strategy

**⚠️ Weak signals:**
- Assumes one permanent staging environment solves everything
- Has no idea how to make test data reproducible

---

<!-- meta group:tools complexity:4 -->
**Q7: What does mutation testing reveal that normal coverage does not?**

**Model Answer:** Coverage tells you code executed; mutation testing tells you whether tests would fail if the code were wrong in meaningful ways. It exposes weak assertions and superficial tests that hit lines without protecting behavior. I would use it selectively for critical logic, not as a blanket gate on every commit.

**Follow-up 1:** Where would mutation testing be overkill?  
**Follow-up 2:** How would you use its results in team coaching?

**✅ Strong signals:**
- Understands assertion quality versus line execution
- Uses mutation testing selectively

**⚠️ Weak signals:**
- Equates high coverage with strong tests
- Cannot infer the value of mutation testing

---

<!-- meta group:tools complexity:4 -->
**Q8: What code quality gates would you enforce in CI for a Java service?**

**Model Answer:** I would enforce the gates that catch costly mistakes early: compilation, tests, formatting/linting if already standardized, dependency and secret scanning, basic static analysis, and compatibility or contract checks where relevant. I would be careful not to turn every advisory signal into a hard blocker. Good quality gates protect the main branch and speed review; bad ones create noise and ritual.

**Follow-up 1:** Which gates should block merges versus report asynchronously?  
**Follow-up 2:** How do you keep gates trusted over time?

**✅ Strong signals:**
- Balances safety with developer flow
- Treats signal quality as part of CI design

**⚠️ Weak signals:**
- Wants every check to be blocking
- Has no strategy for noisy or stale rules

---

### 2.7 Infrastructure [Mandatory | Expected: Expert | 7 min]

<!-- meta group:cloud complexity:4 -->
**Q1: Design infrastructure for a medium-traffic REST service. What would you choose and why?**

**Model Answer:** I would choose managed building blocks where possible: containerized compute, managed relational storage if transactional data matters, centralized observability, private networking, and a clear secrets strategy. The exact platform depends on team maturity: Kubernetes if the team already operates it well, or a simpler managed container platform if not. A platform that the team can run confidently is better than one that looks more advanced on paper.

**Follow-up 1:** What would push you toward a simpler platform?  
**Follow-up 2:** What must be automated before production?

**✅ Strong signals:**
- Balances technical needs with team capability
- Includes security and observability in the baseline

**⚠️ Weak signals:**
- Defaults to Kubernetes automatically
- Ignores secrets, networking, or visibility

---

<!-- meta group:cloud complexity:4 -->
**Q2: Compare IaaS, PaaS, and managed services for the same business case.**

**Model Answer:** IaaS gives maximum control and maximum responsibility. PaaS reduces operational burden but limits flexibility. Managed services are often best when the capability is commodity and engineering time matters more than owning every layer. I choose based on control needs, team skill, compliance, and total cost of ownership, not platform ideology.

**Follow-up 1:** When does lock-in become a valid concern?  
**Follow-up 2:** How do you explain the trade-off to non-engineers?

**✅ Strong signals:**
- Frames the choice around responsibility and opportunity cost
- Includes cost and compliance, not just architecture aesthetics

**⚠️ Weak signals:**
- Talks only in buzzwords
- Treats lock-in as always fatal or never relevant

---

<!-- meta group:cloud complexity:4 -->
**Q3: What secret-management strategy would you set for a microservice platform?**

**Model Answer:** I would centralize secrets in a managed secret store or equivalent platform mechanism, use least-privilege access for workloads and pipelines, prefer short-lived credentials where possible, and make rotation operationally routine. I would also keep secret delivery paths consistent so teams do not improvise. Secure defaults must be usable defaults or teams will route around them.

**Follow-up 1:** What mistakes do teams make with secrets in containers?  
**Follow-up 2:** How would you rotate a critical secret with minimal downtime?

**✅ Strong signals:**
- Talks about storage, access, and rotation together
- Understands developer usability matters

**⚠️ Weak signals:**
- Stores secrets in repos, images, or logs
- Ignores audit and rotation workflow

---

<!-- meta group:cloud complexity:4 -->
**Q4: What belongs in a disaster recovery strategy for an important service?**

**Model Answer:** A real DR strategy includes business impact, RTO/RPO targets, restore procedures, failover approach, dependency mapping, communications, and recovery drills. It must cover data, infrastructure, external dependencies, and operational ownership. Backups alone are not a strategy unless restore has been tested.

**Follow-up 1:** What is the difference between RTO and RPO?  
**Follow-up 2:** How would you right-size DR for different criticalities?

**✅ Strong signals:**
- Includes drills and tested recovery
- Connects DR investment to business importance

**⚠️ Weak signals:**
- Equates DR with snapshots only
- Cannot explain recovery objectives

---

<!-- meta group:cloud complexity:5 -->
**Q5: How would you achieve zero-downtime deployment for a stateful Java service?**

**Model Answer:** I would first challenge whether the service truly must be stateful in-process. If it must be, zero-downtime deployment requires careful session handling, backward-compatible schema changes, connection draining, readiness control, version skew tolerance, and rollback safety. For many systems the real solution is to externalize state and simplify deployment. The hardest part is usually compatibility during the transition, not the deployment switch itself.

**Follow-up 1:** What makes zero-downtime harder for stateful services than stateless ones?  
**Follow-up 2:** How do you sequence schema and application changes safely?

**✅ Strong signals:**
- Recognizes statefulness as the root challenge
- Thinks in compatibility, draining, and rollback

**⚠️ Weak signals:**
- Assumes rolling deployment alone guarantees zero downtime
- Ignores schema and session compatibility

---

<!-- meta group:containers complexity:4 -->
**Q6: Kubernetes vs ECS/Fargate — how do you choose?**

**Model Answer:** Kubernetes offers deep control and a broad ecosystem, but it also requires meaningful operational maturity. ECS/Fargate or similar platforms reduce platform burden and are often better where simplicity and speed matter more than cluster-level flexibility. I choose based on operating capability, platform standardization needs, and how much custom platform behavior the organization truly needs.

**Follow-up 1:** What signals show a team is not ready for Kubernetes?  
**Follow-up 2:** How would you revisit the decision after a year?

**✅ Strong signals:**
- Anchors the decision in operability
- Treats platform choice as revisitable

**⚠️ Weak signals:**
- Picks Kubernetes for prestige
- Has no view on people/process cost

---

<!-- meta group:containers complexity:4 -->
**Q7: What Kubernetes requests and limits standard would you define for a Java team?**

**Model Answer:** I would require every service to declare realistic CPU and memory requests and limits, with JVM settings aligned to those limits and reviewed against actual usage data. The standard should prevent both noisy-neighbor behavior and accidental OOM kills, while still leaving room for measured tuning. Teams should understand that requests affect scheduling and limits affect runtime survival; both matter.

**Follow-up 1:** What anti-patterns show the standard is being gamed?  
**Follow-up 2:** How do you bootstrap good values for a new service?

**✅ Strong signals:**
- Connects Kubernetes resource policy to JVM behavior
- Uses observed workloads, not guesses, to refine defaults

**⚠️ Weak signals:**
- Sets requests and limits arbitrarily
- Cannot explain why Java services need special care here

---

<!-- meta group:observability complexity:4 -->
**Q8: What observability strategy would you define for a platform with five or more microservices?**

**Model Answer:** I would standardize logs, traces, metrics, alerting principles, ownership metadata, and runbook expectations across services. The strategy should make cross-service incident diagnosis fast, not just collect more telemetry. I would also define a small default dashboard and alert set per service so teams start from consistency and add detail where needed.

**Follow-up 1:** Which telemetry standards should be non-negotiable?  
**Follow-up 2:** How do you stop alert sprawl across many services?

**✅ Strong signals:**
- Treats observability as a platform capability
- Balances consistency with local service needs

**⚠️ Weak signals:**
- Focuses only on tools, not diagnosis workflow
- Has no view on standards across teams

---

### 2.8 CI/CD [Mandatory | Expected: Good | 5 min]

<!-- meta group:pipelines complexity:4 -->
**Q1: Design a CI/CD pipeline for a new service from scratch.**

**Model Answer:** I would structure it as fast feedback first: compile, tests, static checks, package, security checks, artifact publication, lower-environment deploy, smoke checks, and controlled promotion to production. It should encode branch protections, immutable artifacts, and clear deployment permissions. A good pipeline is the executable form of the team’s delivery standards.

**Follow-up 1:** What would you block merges on?  
**Follow-up 2:** How do you keep duration under control?

**✅ Strong signals:**
- Thinks about governance as well as stages
- Understands feedback speed matters

**⚠️ Weak signals:**
- Talks only about build and test
- Ignores deployment controls

---

<!-- meta group:pipelines complexity:4 -->
**Q2: How would you design a CI/CD pipeline that actively enforces security rather than treating it as an afterthought?**

**Model Answer:** I would include dependency and image scanning, secret detection, least-privilege pipeline identities, provenance or artifact integrity checks where available, and environment-specific approval rules for high-risk changes. I would also ensure findings are actionable and prioritized, because a noisy security pipeline gets ignored. Enforcement should focus on the risks that truly matter to the service.

**Follow-up 1:** Which security findings should block immediately?  
**Follow-up 2:** How do you avoid security checks becoming pure noise?

**✅ Strong signals:**
- Balances security depth with trust in the pipeline
- Understands security controls must be usable

**⚠️ Weak signals:**
- Treats security as a separate later stage
- Wants all findings to fail every build

---

<!-- meta group:pipelines complexity:4 -->
**Q3: How do you manage secrets safely in CI/CD and deployment pipelines?**

**Model Answer:** Secrets should never live in source control, baked images, or logs. I use centralized secret stores, environment-specific policies, short-lived credentials where possible, and auditable access by pipeline identities. I also want a standard rotation process so secret hygiene is operational, not theoretical.

**Follow-up 1:** What mistakes do teams make with secrets in pipelines?  
**Follow-up 2:** How would you rotate a production secret safely?

**✅ Strong signals:**
- Understands least privilege and auditability
- Thinks about rotation, not only storage

**⚠️ Weak signals:**
- Suggests checked-in env files
- Ignores rotation and access policy

---

<!-- meta group:practices complexity:4 -->
**Q4: Compare blue-green, canary, and rolling deployments.**

**Model Answer:** Blue-green gives clean rollback at the cost of duplicate environment capacity. Rolling is simpler and cheaper but can mix versions during rollout. Canary is best when you can measure impact on a small percentage of traffic and automate rollback from real signals. The right choice depends on risk, cost, observability, and compatibility concerns.

**Follow-up 1:** What makes canary difficult for some services?  
**Follow-up 2:** How would you automate rollback safely?

**✅ Strong signals:**
- Connects rollout style to risk and observability
- Knows cost and rollback trade-offs

**⚠️ Weak signals:**
- Cannot distinguish the strategies clearly
- Chooses by buzzword familiarity

---

<!-- meta group:practices complexity:4 -->
**Q5: When does GitOps make sense for a Kubernetes-based team, and what changes operationally?**

**Model Answer:** GitOps works well when the team wants declarative environment state, auditable deployment changes, and a clear separation between build and deploy responsibilities. Operationally, it shifts discipline toward repository-driven change management, reconcilers, and stronger config review. It is helpful when cluster configuration is important enough to deserve the same review rigor as application code.

**Follow-up 1:** What problems appear when teams adopt GitOps superficially?  
**Follow-up 2:** How do you handle urgent hotfixes in a GitOps model?

**✅ Strong signals:**
- Understands GitOps as an operating model, not just a tool
- Thinks about auditability and workflow change

**⚠️ Weak signals:**
- Describes GitOps only as “deploy from Git”
- Has no view on incident response under GitOps

---

<!-- meta group:practices complexity:5 -->
**Q6: How would you measure and improve pipeline performance as the engineering organization grows?**

**Model Answer:** I would track lead time, queue time, stage duration, flaky test rate, rerun rate, and percentage of failures by cause. Improvement usually comes from parallelization, better test layering, caching, smaller artifacts, and removing low-value blocking steps. The important point is to optimize for trusted fast feedback, not just shorter numbers on a dashboard.

**Follow-up 1:** What metrics are misleading if viewed alone?  
**Follow-up 2:** How do you improve speed without weakening confidence?

**✅ Strong signals:**
- Uses operational metrics to target real bottlenecks
- Balances speed and trust

**⚠️ Weak signals:**
- Measures only total runtime
- Treats faster pipelines as good regardless of failure quality

---

### 2.9 Software Dev Processes [Mandatory | Expected: Expert | 7 min]

<!-- meta group:quality complexity:4 -->
**Q1: How do you document feature design, and when would you use ADRs, RFCs, or fuller design docs?**

**Model Answer:** I use ADRs for discrete decisions, RFCs when a proposal needs review before commitment, and fuller design docs when multiple components or teams must align on scope, alternatives, risks, and rollout. The format matters less than clarity, discoverability, and proportion. Teams need to know where decisions live and what level of detail to expect.

**Follow-up 1:** What is essential in a design doc under time pressure?  
**Follow-up 2:** How do you keep docs alive after launch?

**✅ Strong signals:**
- Chooses format based on problem shape
- Treats docs as team enablement, not ceremony

**⚠️ Weak signals:**
- Uses one document type for everything
- Thinks code alone makes design docs unnecessary

---

<!-- meta group:quality complexity:4 -->
**Q2: How would you build a healthy code review culture on a new team?**

**Model Answer:** I would define review goals clearly, automate low-value style checks, set expectations for responsiveness and tone, and model good behavior in my own reviews. Reviews should focus on correctness, maintainability, design, and security while still being a place for learning. Healthy review culture improves both code quality and team quality.

**Follow-up 1:** What review anti-patterns would you stop immediately?  
**Follow-up 2:** How would you handle a senior engineer giving poor reviews?

**✅ Strong signals:**
- Thinks about behavior, tooling, and norms together
- Connects review quality to delivery outcomes

**⚠️ Weak signals:**
- Sees review only as approval mechanics
- Has no plan for tone or mentoring

---

<!-- meta group:quality complexity:4 -->
**Q3: What policy would you set for AI coding assistants on your team?**

**Model Answer:** I would define acceptable use cases, mandatory verification expectations, sensitive-code boundaries, attribution or disclosure rules if required internally, and explicit responsibility: humans own the change regardless of how it was drafted. The policy should protect quality and security without blocking useful productivity gains. Teams need guardrails and examples, not vague encouragement.

**Follow-up 1:** What kinds of code or data would you prohibit from AI prompts?  
**Follow-up 2:** How would you enforce the policy without creating busywork?

**✅ Strong signals:**
- Balances productivity, confidentiality, and accountability
- Understands policy must be practical to follow

**⚠️ Weak signals:**
- Says “use AI freely, just be careful”
- Treats AI-generated code as lower-review work

---

<!-- meta group:agile complexity:4 -->
**Q4: How do you run productive estimation and planning on a technical team?**

**Model Answer:** I want teams to break work down, expose unknowns, and separate honest sizing from commitment pressure. Good planning is about better decisions under uncertainty, not pretending to predict perfectly. I also feed back actual outcomes so the team improves estimation quality over time.

**Follow-up 1:** How do you handle pressure for false precision?  
**Follow-up 2:** What signs show planning has become unhealthy?

**✅ Strong signals:**
- Makes uncertainty explicit
- Uses decomposition and feedback loops

**⚠️ Weak signals:**
- Treats estimation as pure ceremony
- Has no way to communicate uncertainty

---

<!-- meta group:agile complexity:4 -->
**Q5: How would you onboard a new engineer into a complex codebase?**

**Model Answer:** I would optimize for time to confidence: a clear environment setup path, architecture overview, ownership map, first-task design, and supported code review or pairing in the early weeks. If onboarding depends on tribal knowledge, the team is already paying hidden cost. Good onboarding makes the system learnable.

**Follow-up 1:** Which artifacts help most in week one?  
**Follow-up 2:** How do you know onboarding is improving?

**✅ Strong signals:**
- Focuses on learning curve and confidence
- Mentions first-task selection and architecture context

**⚠️ Weak signals:**
- Says “read the code and ask questions”
- Has no structured ramp-up model

---

<!-- meta group:agile complexity:4 -->
**Q6: How do you run retrospectives that actually lead to change?**

**Model Answer:** I keep retrospectives focused on a few actionable issues, tie them to evidence where possible, and assign owners and follow-up dates for improvements. If the same pain comes up repeatedly without action, the team will stop taking retros seriously. A good retro improves the system, not just the mood in the room.

**Follow-up 1:** What makes a retrospective feel performative?  
**Follow-up 2:** How do you surface tough issues safely?

**✅ Strong signals:**
- Treats retros as an improvement mechanism with accountability
- Balances candor and psychological safety

**⚠️ Weak signals:**
- Focuses only on discussion, not follow-through
- Has no method for handling recurring issues

---

<!-- meta group:devops complexity:4 -->
**Q7: How do you manage technical debt while keeping stakeholders informed and supportive?**

**Model Answer:** I translate technical debt into delivery, reliability, or risk impact instead of presenting it as engineering discomfort. I prefer small visible debt paydown streams plus occasional targeted investments with clear outcomes. Stakeholders support debt work when they can see why it matters and how progress is measured.

**Follow-up 1:** How do you prioritize debt against features?  
**Follow-up 2:** What makes a debt item too vague to fund?

**✅ Strong signals:**
- Frames debt in business-relevant terms
- Uses visible prioritization rather than hidden engineering work

**⚠️ Weak signals:**
- Treats debt as impossible to explain outside engineering
- Has no prioritization framework

---

<!-- meta group:agile complexity:5 -->
**Q8: What does building a healthy engineering culture as a tech lead actually look like in practice?**

**Model Answer:** It means creating an environment where expectations are clear, feedback is safe, ownership is real, quality is visible, and engineers can disagree constructively. In practice that shows up in review norms, incident behavior, planning honesty, onboarding quality, learning opportunities, and how mistakes are handled. Culture is not slogans; it is repeated team behavior shaped by what leaders reward and tolerate.

**Follow-up 1:** What signals tell you culture is degrading before attrition rises?  
**Follow-up 2:** How do you improve culture while under delivery pressure?

**✅ Strong signals:**
- Translates culture into observable team habits
- Understands leaders shape culture through systems and behavior

**⚠️ Weak signals:**
- Speaks only in values statements
- Cannot connect culture to daily engineering practice

---

### 2.10 Modern VCS [Optional | Expected: Expert | If time allows]

<!-- meta group:workflows complexity:4 -->
**Q1: How do you think about force-push, history cleanup, and safe branch hygiene on a team?**

**Model Answer:** History cleanup on personal feature branches can make review and later archaeology clearer, but force-push must be limited to branches where collaboration expectations are explicit. Shared long-lived branches should be protected. The real leadership work is setting norms and protections so the safe path does not depend on everyone having expert Git instincts.

**Follow-up 1:** When is squash merge preferable to merge commit?  
**Follow-up 2:** How would you train less experienced developers to avoid Git disasters?

**✅ Strong signals:**
- Balances clean history with collaboration safety
- Thinks in team policy, not just personal preference

**⚠️ Weak signals:**
- Advocates force-push everywhere or bans it blindly
- Cannot explain the safety implications for teammates

---

<!-- meta group:workflows complexity:4 -->
**Q2: What branching strategy would you recommend for a team of eight engineers and why?**

**Model Answer:** I usually prefer trunk-based development with short-lived branches when CI is healthy and the team can merge frequently. If release coordination demands longer stabilization windows, a light release-branch model may be better. I avoid heavyweight branching models unless the constraints truly require them.

**Follow-up 1:** What must be true for trunk-based development to work well?  
**Follow-up 2:** When is a release branch justified?

**✅ Strong signals:**
- Connects branching choice to CI quality and team discipline
- Avoids cargo-cult Gitflow answers

**⚠️ Weak signals:**
- Chooses by popularity alone
- Ignores integration and feedback cost

---

<!-- meta group:workflows complexity:4 -->
**Q3: How would you define and enforce a branching strategy across multiple repositories and teams?**

**Model Answer:** I would document a small set of allowed workflows, encode them in branch protections and CI requirements, and explain the reasoning in terms of release safety and merge flow. Enforcement should come mostly from tooling, with human review reserved for exceptions. A branching strategy is only real if teams can follow it consistently under pressure.

**Follow-up 1:** What should be enforced automatically?  
**Follow-up 2:** How do you handle a team with a justified exception?

**✅ Strong signals:**
- Combines policy, tooling, and exceptions management
- Understands consistency matters more than theoretical elegance

**⚠️ Weak signals:**
- Relies only on wiki documentation
- Has no plan for enforcement across teams

---

<!-- meta group:git-basics complexity:4 -->
**Q4: A pull request has badly diverged from `main`. How would you guide the engineer and reduce risk?**

**Model Answer:** I would first reduce uncertainty: rebase or merge from `main` in a controlled way, run the full relevant checks, and review for semantic conflicts, not only textual ones. If the branch is too large or old, I may split it, land safe pieces first, or pair on the integration. The leadership goal is to reduce merge risk and help the engineer recover without turning Git cleanup into blame.

**Follow-up 1:** When is rebase better than merge for resolving divergence?  
**Follow-up 2:** What process changes prevent this problem from repeating?

**✅ Strong signals:**
- Thinks about semantic conflict and risk reduction
- Uses coaching, not just Git commands

**⚠️ Weak signals:**
- Treats the problem as purely mechanical
- Has no prevention strategy beyond “sync more often”

---

### 2.11 AI-Led Team Practices [Optional | Expected: Expert | If time allows]

<!-- meta group:agentic-workflows complexity:4 -->
**Q1: How would you integrate AI agents into a sprint workflow without creating chaos?**

**Model Answer:** I would use AI agents for bounded tasks such as codebase exploration, draft tests, migration checklists, or documentation updates, while keeping humans responsible for prioritization, architecture, and final approval. The workflow needs explicit entry points, review expectations, and a way to record what was AI-assisted. AI should reduce toil, not add invisible work or bypass team process.

**Follow-up 1:** Which sprint activities are poor candidates for agents?  
**Follow-up 2:** How would you pilot this with one team first?

**✅ Strong signals:**
- Thinks in workflow design, not just tool access
- Preserves human ownership and review

**⚠️ Weak signals:**
- Wants agents inserted everywhere immediately
- Has no boundary between drafting and decision-making

---

<!-- meta group:ai-governance complexity:4 -->
**Q2: What policy would you set for AI-assisted code review on your team?**

**Model Answer:** I would treat AI as a reviewer aid, not a reviewer of record. The policy should define acceptable uses, confidentiality boundaries, required human review, and how AI comments are triaged so noise does not overwhelm real feedback. The key principle is that accountability stays with engineers, not the tool.

**Follow-up 1:** What review tasks are safe to delegate partially to AI?  
**Follow-up 2:** How do you stop AI review from flooding PRs with low-value comments?

**✅ Strong signals:**
- Keeps human accountability explicit
- Balances assistance with signal quality

**⚠️ Weak signals:**
- Treats AI review as equivalent to human approval
- Has no confidentiality or noise-control policy

---

<!-- meta group:ai-risk complexity:4 -->
**Q3: How do you prevent AI tools from becoming a single point of failure in your engineering process?**

**Model Answer:** I would make sure core workflows still function without the tool: coding standards, review quality, architecture decisions, and debugging practices must remain human-owned capabilities. I would also avoid depending on one vendor or one workflow step for all productivity gains. AI should accelerate a healthy team, not replace the team’s underlying judgment.

**Follow-up 1:** What failure mode would worry you most here?  
**Follow-up 2:** How do you test whether the team can still operate without AI tooling?

**✅ Strong signals:**
- Thinks about resilience of team capability, not just vendor uptime
- Avoids over-centralizing process around one tool

**⚠️ Weak signals:**
- Assumes tool availability and quality are constant
- Has no fallback operating model

---

<!-- meta group:ai-risk complexity:4 -->
**Q4: How would you coach a team that is starting to over-rely on AI for architectural decisions?**

**Model Answer:** I would re-establish decision standards: architecture choices need context, trade-offs, constraints, and evidence from the system, not just plausible text from a model. I would use review discussions and design docs to make reasoning visible and coach engineers to treat AI output as draft input, not authority. The issue is not AI usage itself; it is outsourced judgment.

**Follow-up 1:** What warning signs show this over-reliance early?  
**Follow-up 2:** How do you correct it without banning AI entirely?

**✅ Strong signals:**
- Protects reasoning quality without overreacting
- Uses coaching and design process to rebuild judgment

**⚠️ Weak signals:**
- Either bans AI outright or accepts AI conclusions uncritically
- Cannot explain what good architectural reasoning should include

---

<!-- meta group:ai-governance complexity:4 -->
**Q5: A teammate says, “AI-generated code doesn’t need review because the model already checked it.” How do you respond?**

**Model Answer:** I would be direct: code review exists because production responsibility is human, not because typing is hard. AI can draft, summarize, or suggest tests, but it does not remove the need to verify correctness, security, maintainability, and fit with local conventions. If anything, AI-generated code often deserves more careful review because it can look polished while being contextually wrong.

**Follow-up 1:** How would you explain this to a fast-moving product team?  
**Follow-up 2:** Would you require disclosure that code was AI-assisted?

**✅ Strong signals:**
- Re-centers accountability and local context
- Understands polished output can hide shallow correctness

**⚠️ Weak signals:**
- Equates model confidence with correctness
- Has no review policy for AI-assisted changes

---

<!-- meta group:ai-governance complexity:4 -->
**Q6: What metrics would you use to measure whether AI tooling is improving velocity and quality?**

**Model Answer:** I would track cycle time, review turnaround, defect escape, rework rate, documentation freshness, and perhaps developer satisfaction, but always interpret them together. I would also compare where AI is used versus where it is not, because raw before/after numbers can be misleading. The goal is not proving AI adoption was smart; it is learning whether it helps under real constraints.

**Follow-up 1:** Which metrics are easiest to misread here?  
**Follow-up 2:** How long would you run a pilot before judging it?

**✅ Strong signals:**
- Chooses metrics that reflect both speed and quality
- Understands attribution is tricky and needs context

**⚠️ Weak signals:**
- Measures only lines of code or story points
- Assumes any speedup is good regardless of defect impact

---

<!-- meta group:ai-governance complexity:5 -->
**Q7: What IP and licence concerns do you consider when teams use AI-generated code?**

**Model Answer:** I care about provenance, policy compliance, confidentiality of prompts, compatibility with project licensing, and whether the organization has rules for disclosure or restricted code domains. Even if the legal position is still evolving, engineering policy should already be clear about what can be pasted into tools, what must be reviewed carefully, and who owns the decision to ship AI-assisted output. This is governance, not just legal cleanup after the fact.

**Follow-up 1:** What kinds of repositories or components would you treat as higher risk?  
**Follow-up 2:** How would you work with legal or compliance teams on policy?

**✅ Strong signals:**
- Understands IP risk is about process and provenance as well as code
- Connects engineering behavior to legal and compliance expectations

**⚠️ Weak signals:**
- Dismisses licence concerns as someone else’s problem
- Has no policy for prompt confidentiality or provenance

---`r`n## Phase 3 — Practical Tasks (20 min)

### Task 1: System Design — Notification Service (12 min)

**Give to candidate:**
> Design a notification service that sends email, SMS, and push notifications. It must handle at least 10,000 notifications per minute. Describe the architecture, key components, data model, failure handling, and how you would ensure at-least-once delivery.

**Model Solution:**
A strong design starts with an asynchronous, event-driven pipeline. A producer publishes notification requests to a durable broker such as Kafka or RabbitMQ. Separate channel workers consume and deliver email, SMS, and push independently so one provider outage does not block all channels. A notification table stores request metadata, channel, user ID, payload reference, status, retry count, and idempotency key. At-least-once delivery is handled through durable queue semantics plus idempotent consumers: each worker checks whether a notification with the same delivery key has already been processed before sending. Failed deliveries go through exponential backoff with a dead-letter queue after retry exhaustion. Operationally, I would add rate limiting per provider, metrics per channel, and clear dashboards on backlog, failures, and retry growth.

**Evaluation criteria:**
- ✅ Identifies asynchronous messaging as the core scaling pattern
- ✅ Separates channels and failure domains cleanly
- ✅ Mentions idempotency, retries, and dead-letter handling
- ✅ Includes observability and provider-specific rate limits
- ⚠️ Designs everything synchronously behind a REST endpoint
- ⚠️ No plan for duplicate processing or provider outages
- ⚠️ Puts all delivery logic in one service class with no separation by channel

**Time:** 12 minutes

---

### Task 2: Prioritization Scenario — Tech Debt vs Features (5 min)

**Give to candidate:**
> Your team has a legacy monolith that needs to be broken into microservices. You have three months, but product is also asking for five new features. How do you approach this?

**Model Solution:**
A strong Lead answer avoids both extremes: neither a big-bang rewrite nor indefinite neglect. I would start by identifying why decomposition is needed: deployment pain, scaling hotspots, ownership issues, release bottlenecks, or reliability concerns. Then I would frame options with product in business terms: if features must continue, use an incremental approach such as the Strangler Fig pattern and extract only the most valuable boundaries first. I would protect capacity for enabling work, define success metrics, and avoid rewriting stable parts of the monolith without evidence. The recommendation should balance technical risk, delivery continuity, and team capacity rather than treating architecture as an isolated engineering preference.

**Evaluation criteria:**
- ✅ Balances product pressure with architectural work
- ✅ Avoids a big-bang rewrite unless there is extraordinary justification
- ✅ Uses measurable criteria for deciding what to extract first
- ✅ Communicates in business-impact language
- ⚠️ Says "rewrite everything" without migration strategy
- ⚠️ Says "ignore architecture until later" despite ongoing business pain
- ⚠️ No prioritization framework or stakeholder communication plan

**Time:** 5 minutes

---

### Task 3: Code Review — Design Smell (3 min)

**Give to candidate:**
```java
@Service
public class OrderService {
    @Autowired private UserRepository userRepository;
    @Autowired private ProductRepository productRepository;
    @Autowired private PaymentService paymentService;
    @Autowired private EmailService emailService;
    @Autowired private InventoryService inventoryService;
    @Autowired private ShippingService shippingService;
    @Autowired private NotificationService notificationService;

    public void placeOrder(OrderRequest request) {
        User user = userRepository.findById(request.getUserId());
        // validate user, check inventory, process payment,
        // send email, update inventory, create shipping, send notification
        // all in one method, 200 lines
    }
}
```
> Review this code as a Lead would. What would you flag, and how would you guide the engineer?

**Model Solution:**
The core smell is excessive responsibility: orchestration, validation, payment coordination, shipping, inventory, and notification logic are all collapsed into one service. The field injection style also hides dependencies and makes testing harder. I would suggest extracting clear collaborators by responsibility, moving workflow coordination into a more explicit application layer if needed, and standardizing constructor injection. I would also discuss transaction boundaries and failure handling: which parts must be atomic, which should be asynchronous, and where compensations or events fit better than a giant imperative method.

**Evaluation criteria:**
- ✅ Identifies SRP violation and hidden dependencies
- ✅ Suggests concrete refactoring direction, not just criticism
- ✅ Mentions testing, transaction, and failure-boundary concerns
- ⚠️ Focuses only on style or formatting
- ⚠️ Misses the architectural smell entirely

**Time:** 3 minutes

---

## Phase 4 — Behavioral Questions (8 min)

**Q1: Tell me about a time you led a team through a production outage.**
- **Good answer patterns:** Establishes incident command or clear ownership, prioritizes mitigation before root cause, communicates status clearly, runs or contributes to a blameless postmortem, implements preventive follow-up
- **Weak answer patterns:** Focuses only on heroics, blames an individual, no mention of communication or prevention, cannot separate mitigation from diagnosis

**Q2: Describe a time you pushed back on an unrealistic deadline. How did you do it?**
- **Good answer patterns:** Brings options and trade-offs, reframes scope/time/quality triangle, uses evidence rather than emotion, keeps relationship constructive
- **Weak answer patterns:** Either immediately accepts impossible work or refuses without offering alternatives; frames stakeholders as the enemy

**Q3: How have you handled a team member repeatedly producing poor-quality code?**
- **Good answer patterns:** Specific support plan, expectations clarified, coaching plus follow-up, uses reviews and pairing constructively, escalates fairly if needed
- **Weak answer patterns:** Public shaming, vague complaints, no feedback process, jumps straight to removal without coaching

**Q4: Tell me about a technical decision you made that was unpopular at first. What happened?**
- **Good answer patterns:** Explains context, alternatives, and rationale; listened to objections; measured outcome; willing to admit what they would change
- **Weak answer patterns:** Presents themselves as always right; dismisses dissent; no reflection on impact or trade-offs

**Q5: How do you make hiring decisions for engineers near the border between two levels?**
- **Good answer patterns:** Uses evidence against a clear bar, distinguishes current level from growth potential, calibrates with other interviewers, avoids halo effect from one strong area
- **Weak answer patterns:** Uses gut feel only, overweights charisma, has no explicit rubric, cannot explain trade-offs between current capability and potential

---

## Phase 5 — Wrap-Up (5 min)

Give the candidate a few minutes to ask questions. Strong Lead candidates usually explore not just technology but ownership model, operating environment, quality culture, and how decisions get made.

**Examples of strong Lead candidate questions:**
1. "How are architectural decisions made today, and who owns the final call when teams disagree?"
2. "What are the biggest reliability or delivery bottlenecks in the current platform?"
3. "How much autonomy do teams have over infrastructure, CI/CD, and service conventions?"
4. "What does success look like for this role in the first six months?"
5. "How do engineering leaders partner with product when quality or architectural investment is needed?"

**Closing note for interviewer:**
> "Thanks — that covers the areas I wanted to explore today. We’ll consolidate feedback from the interview loop and get back to you with next steps. Before we wrap up, is there anything else you'd like to ask?"

---

## Phase 6 — Assessment Template

```text
CANDIDATE: _______________  DATE: ___________  INTERVIEWER: _______________
LEVEL ASSESSED: Lead (TE10)

TECHNICAL SCORES (1=Zero | 2=Basic | 3=Entry | 4=Average | 5=Good | 6=Expert)
┌─────────────────────────────────┬────────┬───────────┬───────────────────────┐
│ Area                            │ Score  │ Expected  │ Notes                 │
├─────────────────────────────────┼────────┼───────────┼───────────────────────┤
│ Java Core                       │  /6    │ 6 Expert  │                       │
│ Frameworks & Spring             │  /6    │ 6 Expert  │                       │
│ Data Storages                   │  /6    │ 6 Expert  │                       │
│ Architecture & Design           │  /6    │ 5 Good    │                       │
│ Testing                         │  /6    │ 6 Expert  │                       │
│ API Design                      │  /6    │ 5 Good    │                       │
│ Software Dev Processes          │  /6    │ 6 Expert  │                       │
│ Infrastructure                  │  /6    │ 6 Expert  │                       │
│ CI/CD                           │  /6    │ 5 Good    │                       │
│ Modern VCS (optional)           │  /6    │ 6 Expert  │                       │
└─────────────────────────────────┴────────┴───────────┴───────────────────────┘
Mandatory Areas Average: ___ / 6

LEADERSHIP & SOFT SKILLS (1–5)
Communication:          ___ / 5
Problem-Solving:        ___ / 5
Culture Fit:            ___ / 5
Leadership Signals:     ___ / 5

OVERALL SCORE = (Mandatory avg/6 × 5 × 0.50)
              + (Problem-Solving × 0.30)
              + (Communication × 0.10)
              + (Culture Fit × 0.10)
             = ___

MINIMUM TO HIRE AS LEAD:
- Mandatory areas average ≥ 5.0
- No mandatory area below 4
- Leadership Signals ≥ 3/5

SENIORITY RECOMMENDATION:
[ ] Hire as Lead   [ ] Hire as Senior   [ ] No Hire

HIRE DECISION:
[ ] Hire   [ ] No Hire   [ ] On Hold

JUSTIFICATION:
_________________________________________________________________
_________________________________________________________________

LEADERSHIP OBSERVATIONS:
_________________________________________________________________

RED FLAGS OBSERVED:
_________________________________________________________________

STRENGTHS:
_________________________________________________________________
```
