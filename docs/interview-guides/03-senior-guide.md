# Java Technical Interview Guide — Senior (TE08)

**Duration:** 1.25–1.5 hours | **Experience:** 4–6 years | **Matrix Level:** TE08

---

## Phase 0 — Guide Header

### Interview Purpose
Validate that the candidate has **deep, practical expertise** across all core Java areas, can explain architectural trade-offs, design non-trivial solutions, and handle system complexity. At this level, surface-level knowledge is not enough — the candidate must demonstrate they have hit real production problems and reasoned through them.

### Expected Competencies

| Knowledge Area | Obligation | Expected Proficiency |
|---|---|---|
| Java Core | Mandatory | Good — deep understanding, multithreading, JVM |
| Frameworks & Spring | Mandatory | Good — AOP, transactions, bean lifecycle |
| Software Architecture & Design | Mandatory | Good — patterns, trade-offs, design justification |
| API Design | Mandatory | Good — REST design, versioning, idempotency |
| Data Storages | Mandatory | Good — ACID/CAP/BASE, indexes, query tuning |
| Testing | Mandatory | Good — TDD, integration tests, testing strategy |
| Software Dev Processes | Mandatory | Good — code review, estimation, tech debt |
| Infrastructure | Mandatory | Good — Docker advanced, Kubernetes basics, cloud |
| Modern VCS | Optional | Good — advanced Git, Git Workflow |
| CI/CD | Optional | Entry — CI pipeline basics, ENV types |

### Evaluation Criteria
- Explains **trade-offs** unprompted (not just "it depends")
- Has designed **systems**, not just features
- Knows **JVM internals**, GC, concurrency model
- Proactively considers **failure modes** and edge cases
- Demonstrates **ownership** — can describe production incidents they resolved

### Red Flags 🚩
1. 🚩 Can only explain concepts but has never applied them in a real project
2. 🚩 Cannot explain why `count++` is not thread-safe
3. 🚩 Describes @Transactional without knowing its proxying limitations
4. 🚩 Has never written an integration test or used TestContainers
5. 🚩 Cannot read or reason about a database EXPLAIN plan
6. 🚩 All architectural answers follow the same pattern regardless of requirements ("just use microservices")
7. 🚩 No opinion on when NOT to use a pattern they recommend

### Time Budget

| Phase | Activity | Time |
|---|---|---|
| Phase 1 | Opening & Ice-Breakers | 7 min |
| Phase 2 | Technical Deep Dive | 60 min |
| Phase 3 | Practical Tasks | 20 min |
| Phase 4 | Behavioral Questions | 7 min |
| Phase 5 | Wrap-Up | 5 min |
| Phase 6 | Assessment (post-interview) | — |

---

## Phase 1 — Opening & Ice-Breakers (7 min)

**Q1: What's the most technically complex system or feature you've built, and what made it hard?**
- **Purpose:** Calibrate actual depth of experience; identify if they think at feature or system level
- **Interviewer tip:** Strong candidates describe specific technical challenges (concurrency, consistency, scale), not just business complexity

**Q2: What's an architectural decision you made that you'd change with hindsight?**
- **Purpose:** Assess self-awareness, learning mindset, and whether they reflect on past work
- **Interviewer tip:** Red flag if they say "nothing" or give a very trivial example

**Q3: How do you approach mentoring more junior engineers on your team?**
- **Purpose:** Check for early signs of leadership thinking (important for Senior → Lead growth)
- **Interviewer tip:** Note whether they talk about teaching concepts vs unblocking vs code review

**Q4: What was the last production incident you were involved in? What caused it and how was it resolved?**
- **Purpose:** Real-world debugging and incident handling experience
- **Interviewer tip:** Listen for structured thinking (identify, isolate, fix, prevent) not just storytelling

**Q5: What's a technology or Java feature you learned recently that changed how you approach problems?**
- **Purpose:** Gauge continuous learning and curiosity
- **Interviewer tip:** Specific answer (e.g., records, virtual threads, Kafka streams) is stronger than a generic one

---

## Phase 2 — Technical Deep Dive (60 min)

---

### 2.1 Java Core [Mandatory | Expected: Good | 12 min]

<!-- meta group:generics complexity:3 -->
**Q1: What is type erasure in Java generics? What are its practical implications?**

**Model Answer:** Type erasure means generic type information is removed at compile time and replaced with bounds or `Object`. At runtime, `List<String>` and `List<Integer>` are both just `List`. Practical implications: you cannot do `instanceof List<String>`, you cannot create `new T[]`, and libraries like Jackson need `TypeReference` or an explicit `Class<T>` token to preserve type information.

**Follow-up 1:** How would you work around erasure to get the runtime type of a generic parameter?
**Follow-up 2:** What is a reifiable type in Java?

**✅ Strong signals:** Explains the backward-compatibility reason, gives practical examples, and mentions `Class<T>` or `TypeReference`.
**⚠️ Weak signals:** Stops at "generics disappear at runtime" and cannot explain any real impact.

---

<!-- meta group:language-features complexity:3 -->
**Q2: When do record types and sealed classes improve a design, and when are they a poor fit?**

**Model Answer:** Records are ideal for immutable data carriers where the main value is the state itself: DTOs, value objects, event payloads. Sealed classes help when you want a closed set of subtypes and the compiler to help enforce exhaustive handling, such as command hierarchies or domain state machines. They are a poor fit when objects have significant mutable behaviour, ORM frameworks need proxies or no-arg constructors, or the subtype set must remain open to third parties.

**Follow-up 1:** What trade-offs do records introduce for JPA entities?
**Follow-up 2:** How do sealed classes work with pattern matching in newer Java versions?

**✅ Strong signals:** Connects both features to domain modeling, safety, and explicit constraints.
**⚠️ Weak signals:** Treats them as syntax sugar only and cannot say when not to use them.

---

<!-- meta group:language-features complexity:3 -->
**Q3: How do text blocks and pattern matching improve readability, and what mistakes do teams make when adopting them?**

**Model Answer:** Text blocks reduce escaping noise for SQL, JSON, and multiline messages, which makes tests and templates easier to read. Pattern matching for `instanceof` and switch reduces casting boilerplate and makes branching logic clearer. The common mistakes are using text blocks for content that should live in a resource file, and using pattern matching to hide poor object design rather than introducing polymorphism where it belongs.

**Follow-up 1:** When would you move a text block into a dedicated template or resource file?
**Follow-up 2:** How does pattern matching change the trade-off between switches and polymorphism?

**✅ Strong signals:** Talks about readability and maintenance, not just shorter syntax.
**⚠️ Weak signals:** Only lists features and cannot explain any practical boundary.

---

<!-- meta group:concurrency complexity:3 -->
**Q4: Compare synchronized, volatile, and AtomicInteger for thread safety. When do you use each?**

**Model Answer:** `synchronized` gives mutual exclusion and visibility, so it is appropriate for compound actions such as read-modify-write. `volatile` gives visibility and ordering guarantees for a single variable but not atomicity, so it fits flags and published references. `AtomicInteger` uses CAS to perform lock-free single-variable updates and works well for counters under contention. The choice depends on whether you need visibility only, compound atomicity, or non-blocking atomic updates.

**Follow-up 1:** Why is `count++` not atomic even if count is volatile?
**Follow-up 2:** When would you prefer synchronized over AtomicInteger despite the performance cost?

**✅ Strong signals:** Distinguishes visibility from atomicity and mentions CAS.
**⚠️ Weak signals:** Says volatile makes code thread-safe without qualification.

---

<!-- meta group:concurrency complexity:4 -->
**Q5: Explain the Java Memory Model. What is the happens-before relationship?**

**Model Answer:** The Java Memory Model defines how threads interact through memory and when writes become visible across threads. Happens-before is the key rule set: if action A happens-before action B, then B must observe A's effects. Important guarantees include monitor unlock before subsequent lock on the same monitor, volatile write before subsequent volatile read, and thread start/join boundaries. Without those guarantees, the JVM and CPU may reorder operations in ways that are locally correct but globally unsafe for concurrent code.

**Follow-up 1:** Why can the JVM reorder instructions, and why is that normally safe?
**Follow-up 2:** Give me a concrete example where missing a happens-before guarantee causes a bug.

**✅ Strong signals:** Mentions visibility, CPU caches, ordering, and a real bug scenario such as a non-volatile stop flag.
**⚠️ Weak signals:** Defines it only as "volatile makes things thread-safe" and cannot give an example.

---

<!-- meta group:async-programming complexity:4 -->
**Q6: How does CompletableFuture work, and when would you move it onto a custom executor or ForkJoinPool?**

**Model Answer:** `CompletableFuture` lets you compose asynchronous work without blocking on every step. `thenApply` transforms a result, `thenCompose` flattens nested futures, and `thenCombine` joins independent branches. By default many async stages use the common ForkJoinPool, which is fine for short CPU-bound work but risky for blocking I/O. A custom executor is safer when you need bounded concurrency, workload isolation, or different pools for CPU-bound and I/O-bound tasks.

**Follow-up 1:** What's the difference between `thenApply` and `thenCompose`?
**Follow-up 2:** How do you handle exceptions in a CompletableFuture chain?

**✅ Strong signals:** Explains composition, error handling, and why executor choice matters operationally.
**⚠️ Weak signals:** Knows the API names but not the difference between composition and blocking.

---

<!-- meta group:concurrency complexity:4 -->
**Q7: What are lock-free data structures, and what trade-offs do they introduce compared with traditional locking?**

**Model Answer:** Lock-free structures use atomic primitives such as CAS so that at least one thread makes progress without blocking others on a mutex. They can reduce contention and avoid some deadlock scenarios, which is why queues, counters, and ring buffers often use them. The trade-offs are complexity, retry loops under contention, ABA-style problems, harder debugging, and the fact that lock-free is not automatically faster once coordination spans multiple variables or invariants.

**Follow-up 1:** What problem does the ABA issue create, and how can it be mitigated?
**Follow-up 2:** When is a plain lock still the better engineering choice?

**✅ Strong signals:** Knows CAS, progress guarantees, and that simpler locking may still win for maintainability.
**⚠️ Weak signals:** Assumes lock-free always means faster and cannot describe any downside.

---

<!-- meta group:concurrency complexity:4 -->
**Q8: What changes with virtual threads in Project Loom, and what problems do they solve well or poorly?**

**Model Answer:** Virtual threads make thread-per-request practical again by making blocked threads cheap to park and resume. They are excellent for high-concurrency I/O-heavy workloads because application code can stay straightforward instead of becoming callback-heavy. They do not make CPU-bound work faster, and they still require care around pinning, thread-local usage, connection pools, and libraries that assume platform-thread semantics. The main benefit is simpler concurrency with better scalability for blocking operations.

**Follow-up 1:** What situations can pin a virtual thread to its carrier thread?
**Follow-up 2:** How would virtual threads change the design of a servlet-based service?

**✅ Strong signals:** Understands the I/O focus, pinning caveats, and interaction with downstream resource limits.
**⚠️ Weak signals:** Thinks virtual threads are a general performance multiplier for any workload.

---

<!-- meta group:jvm complexity:4 -->
**Q9: Compare G1 and ZGC. What would make you switch from one to the other?**

**Model Answer:** G1 is a strong general-purpose collector that balances throughput and pause-time goals using heap regions, which is why it is a sensible default for many services. ZGC optimises for extremely low pause times, especially on large heaps, at the cost of different tuning assumptions and sometimes lower raw throughput. I would consider ZGC when latency budgets are strict and GC pauses are materially affecting tail latency; I would stay with G1 when the current pause profile is acceptable and operational simplicity matters more than squeezing out ultra-low pauses.

**Follow-up 1:** What GC metrics would you monitor before changing collectors?
**Follow-up 2:** Why can low average pause time still hide a user-facing latency problem?

**✅ Strong signals:** Frames the decision around workload, heap size, and tail latency rather than naming collectors from memory.
**⚠️ Weak signals:** Cannot explain any practical difference beyond "one is newer."

---

### 2.2 Frameworks & Spring [Mandatory | Expected: Good | 8 min]

<!-- meta group:dependency-injection complexity:3 -->
**Q1: Compare constructor injection, field injection, and setter injection in Spring. What are the trade-offs?**

**Model Answer:** Constructor injection is the default recommendation because dependencies are explicit, the object is valid after construction, and the class is easy to test without Spring. Field injection is concise but hides dependencies and makes the object harder to instantiate or reason about outside the container. Setter injection works for optional collaborators or late-bound configuration, but it weakens immutability and makes partial initialisation easier by accident.

**Follow-up 1:** How do you break a circular dependency if it cannot be refactored?
**Follow-up 2:** Does constructor injection work with `@Configuration` beans and prototype-scoped beans?

**✅ Strong signals:** Prefers constructor injection for explicitness and testability.
**⚠️ Weak signals:** Treats all three styles as equivalent syntax choices.

---

<!-- meta group:bean-lifecycle complexity:3 -->
**Q2: What are Spring bean scopes and when would you use each?**

**Model Answer:** Singleton is the default and fits stateless services. Prototype creates a new instance per lookup and is appropriate for stateful or non-thread-safe objects, but it must be requested carefully when injected into singletons. Request, session, and websocket scopes are web-specific and tie instance lifetime to the surrounding context. The classic trap is assuming a prototype injected into a singleton will be recreated automatically when in reality it is usually resolved once.

**Follow-up 1:** How do you inject a prototype bean correctly into a singleton?
**Follow-up 2:** What happens if you make a `@RestController` prototype-scoped?

**✅ Strong signals:** Knows the prototype-in-singleton trap and mentions `ObjectProvider` or lookup patterns.
**⚠️ Weak signals:** Only knows singleton and prototype and has never hit lifecycle issues.

---

<!-- meta group:http-clients complexity:3 -->
**Q3: How do Feign, RestTemplate, and WebClient differ, and what drives the choice between them?**

**Model Answer:** `RestTemplate` is the older imperative client and is now effectively in maintenance mode. Feign is a declarative client that reduces boilerplate for service-to-service integrations, especially when paired with service discovery and shared contracts. `WebClient` supports both reactive and imperative usage and is the recommended modern client, particularly when you need non-blocking I/O or streaming. The choice is driven by the app style, operational needs, and whether a declarative abstraction helps or hides too much.

**Follow-up 1:** When does Feign become dangerous in a distributed system?
**Follow-up 2:** Why is blindly calling `.block()` on WebClient often a bad compromise?

**✅ Strong signals:** Connects the choice to programming model, resilience, and observability.
**⚠️ Weak signals:** Picks one tool by habit and cannot justify the trade-off.

---

<!-- meta group:caching complexity:3 -->
**Q4: How does `@Cacheable` work in Spring, and what makes cache eviction hard in real systems?**

**Model Answer:** `@Cacheable` stores method results by key so repeated calls can avoid the underlying work. The easy part is adding the annotation; the hard part is designing cache keys, TTLs, and invalidation so stale data does not become a hidden correctness bug. Eviction gets tricky when updates happen in multiple code paths, when multiple nodes maintain their own caches, or when the cache lifetime does not match the business semantics of the data.

**Follow-up 1:** When would you prefer explicit eviction over time-based expiry?
**Follow-up 2:** What problems appear when different service instances cache the same entity independently?

**✅ Strong signals:** Talks about coherence, staleness, and invalidation, not just speed.
**⚠️ Weak signals:** Views caching as a free performance win with no correctness trade-off.

---

<!-- meta group:aop complexity:3 -->
**Q5: How does Spring AOP work under the hood? What are its limitations?**

**Model Answer:** Spring AOP wraps beans with JDK dynamic proxies or CGLIB proxies and applies advice when calls go through the proxy. That means self-invocation bypasses the proxy, only Spring-managed beans are affected, and private methods are not advised in standard Spring AOP. It is powerful for cross-cutting concerns such as transactions and metrics, but its proxy model creates failure modes that candidates should be able to explain.

**Follow-up 1:** Explain the `@Transactional` self-invocation problem with a concrete example.
**Follow-up 2:** What's the difference between Spring AOP and full AspectJ?

**✅ Strong signals:** Understands proxying and can explain why annotations sometimes appear to "not work."
**⚠️ Weak signals:** Describes AOP only as magic behind annotations.

---

<!-- meta group:transactions complexity:4 -->
**Q6: Describe common `@Transactional` pitfalls in Spring.**

**Model Answer:** The most common pitfalls are self-invocation, wrong rollback expectations for checked exceptions, annotating private methods, and misunderstanding propagation. Another frequent issue is assuming lazy-loaded JPA associations will still work outside the transaction boundary. Strong candidates know that transaction boundaries are both a code-structure concern and a runtime concern, not just an annotation to add after the fact.

**Follow-up 1:** How would you verify that a method rolls back on a checked exception?
**Follow-up 2:** When would you use `REQUIRES_NEW` propagation?

**✅ Strong signals:** Can explain at least three real failure modes and when propagation changes behaviour.
**⚠️ Weak signals:** Only says "put `@Transactional` on the service method."

---

<!-- meta group:resilience complexity:4 -->
**Q7: How would you apply Resilience4j circuit breakers in a Spring service without making the system harder to reason about?**

**Model Answer:** A circuit breaker should wrap clearly identified remote calls, expose metrics, and have thresholds tied to real latency and failure budgets instead of arbitrary defaults. In Spring, Resilience4j integrates cleanly with annotations or functional decorators, but the harder part is pairing circuit breaking with timeouts, retries, fallbacks, and alerting so the combined behaviour is predictable. Used well, it prevents thread and connection-pool exhaustion; used badly, it can mask outages or produce surprising fallback data.

**Follow-up 1:** What is the difference between retrying a call and opening a circuit?
**Follow-up 2:** How would you test half-open behaviour locally?

**✅ Strong signals:** Talks about timeouts, fallback semantics, and metrics rather than only the annotation name.
**⚠️ Weak signals:** Treats circuit breakers as a generic performance feature.

---

<!-- meta group:batch-processing complexity:4 -->
**Q8: What problems is Spring Batch designed to solve, and what concepts should a senior engineer know before introducing it?**

**Model Answer:** Spring Batch is built for large, restartable, chunk-oriented processing where throughput, checkpointing, retries, and auditing matter. Senior engineers should understand jobs, steps, item readers/writers/processors, chunk size, idempotency, and restart semantics before adopting it. It is useful for back-office workloads such as imports, billing, and reconciliation, but it is overkill for simple cron jobs that just run one straightforward query and exit.

**Follow-up 1:** Why does idempotency matter in batch steps?
**Follow-up 2:** When would you partition a batch job across workers?

**✅ Strong signals:** Connects Spring Batch to restartability and operational safety, not just scheduled execution.
**⚠️ Weak signals:** Describes it as "Spring for cron jobs."

---

<!-- meta group:reactive-spring complexity:4 -->
**Q9: When is Spring WebFlux the right choice, and when is classic Spring MVC still the better answer?**

**Model Answer:** WebFlux makes sense when the workload is highly concurrent and I/O-bound, especially if the full call chain can remain non-blocking. It can improve resource efficiency, but it also introduces cognitive overhead, a different debugging model, and new failure modes if blocking code leaks into the pipeline. Spring MVC remains a very strong choice for straightforward request-response services, especially when the team, libraries, and data access stack are imperative.

**Follow-up 1:** What happens if a blocking JDBC call sits inside a reactive chain?
**Follow-up 2:** How would you explain backpressure to a team new to reactive programming?

**✅ Strong signals:** Frames the decision around workload shape, team maturity, and end-to-end non-blocking constraints.
**⚠️ Weak signals:** Recommends WebFlux simply because it is newer.

---

### 2.3 Software Architecture & Design [Mandatory | Expected: Good | 10 min]

<!-- meta group:design-principles complexity:3 -->
**Q1: Walk me through a real example of applying one SOLID principle that improved your code.**

**Model Answer:** A strong answer describes a concrete before/after. For example, replacing a large `switch` over report types with a `ReportGenerator` interface and per-report implementations applies Open/Closed and often improves testability as well. The important part is not reciting SOLID, but showing where one principle reduced change risk, clarified responsibilities, or made extension safer.

**Follow-up 1:** What's a case where strictly following SOLID actually made things worse?
**Follow-up 2:** How does SOLID relate to testability?

**✅ Strong signals:** Gives a specific production example and treats SOLID as a tool, not a religion.
**⚠️ Weak signals:** Can define the acronym but cannot connect it to a real design change.

---

<!-- meta group:architecture-patterns complexity:3 -->
**Q2: What is hexagonal architecture (ports and adapters)? When would you recommend it?**

**Model Answer:** Hexagonal architecture keeps the domain at the centre and pushes infrastructure behind adapters. The core defines ports; databases, APIs, and messaging systems implement them. That makes domain logic testable without infrastructure and reduces accidental coupling. It is useful for complex domains or long-lived systems, but it is overkill for simple CRUD services where the extra abstraction adds little value.

**Follow-up 1:** How does hexagonal architecture differ from layered architecture?
**Follow-up 2:** How do you organise packages in a hexagonal project?

**✅ Strong signals:** Understands dependency direction and knows when not to introduce the pattern.
**⚠️ Weak signals:** Describes it vaguely as "clean code architecture."

---

<!-- meta group:distributed-systems complexity:3 -->
**Q3: Compare event-driven architecture with synchronous request-response. What drives the choice?**

**Model Answer:** Synchronous calls are simpler to reason about and give immediate feedback, but they create temporal coupling because both sides must be available together. Event-driven systems decouple producers and consumers and scale well for fan-out, retries, and asynchronous workflows, but they push complexity into ordering, observability, and eventual consistency. Strong engineers explain where each style fits and why most real systems end up hybrid.

**Follow-up 1:** How do you handle failures when a consumer crashes halfway through processing?
**Follow-up 2:** How do you preserve ordering in a Kafka-based workflow?

**✅ Strong signals:** Talks about coupling and eventual consistency with real examples.
**⚠️ Weak signals:** Says async is always better because it scales.

---

<!-- meta group:resilience complexity:4 -->
**Q4: Explain the circuit breaker pattern. When does it activate and what does it prevent?**

**Model Answer:** A circuit breaker tracks recent failures and latency for a downstream dependency. In the closed state, traffic flows normally; in the open state, calls fail fast; and in half-open, a limited probe determines whether recovery has happened. Its purpose is to stop cascading failure by preventing waiting threads, connection pools, and retries from overwhelming the caller when a dependency is already unhealthy.

**Follow-up 1:** What's the difference between a circuit breaker and a retry policy?
**Follow-up 2:** What metrics would you monitor to tune the thresholds?

**✅ Strong signals:** Knows the three states and ties them to failure containment.
**⚠️ Weak signals:** Thinks circuit breakers are just retries by another name.

---

<!-- meta group:observability complexity:4 -->
**Q5: How do you design for observability in a microservice? What's the difference between logging, tracing, and metrics?**

**Model Answer:** Logging records discrete events, metrics summarise numerical behaviour over time, and tracing follows a single request across service boundaries. A well-observable service emits structured logs with correlation IDs, latency/error/saturation metrics, and distributed traces for remote calls. The deeper senior-level point is that observability must be designed into interfaces and operations early; otherwise debugging a distributed failure becomes guesswork.

**Follow-up 1:** How would you propagate a correlation ID across asynchronous boundaries?
**Follow-up 2:** What's the difference between a health endpoint and a readiness probe?

**✅ Strong signals:** Distinguishes the three pillars clearly and connects them to production diagnosis.
**⚠️ Weak signals:** Suggests "just add more logs."

---

<!-- meta group:distributed-systems complexity:4 -->
**Q6: What problem does the Saga pattern solve, and what trade-offs come with orchestration vs choreography?**

**Model Answer:** Saga coordinates a business transaction across multiple services without a single ACID transaction. Each local step commits independently and defines a compensating action if the overall workflow fails. Orchestration centralises the flow and improves visibility, while choreography keeps services loosely coupled but can become harder to trace and evolve. The trade-off is exchanging strict atomicity for availability and operational complexity.

**Follow-up 1:** Which business actions are genuinely compensatable and which are not?
**Follow-up 2:** How do you make saga steps idempotent?

**✅ Strong signals:** Knows compensation, local transactions, and the visibility vs coupling trade-off.
**⚠️ Weak signals:** Describes Saga as "distributed rollback" without nuance.

---

<!-- meta group:distributed-systems complexity:4 -->
**Q7: Why does the outbox pattern exist, and how does it help with consistency between a database and a message broker?**

**Model Answer:** The outbox pattern solves the dual-write problem: updating the database and publishing an event are two separate side effects that can diverge if one succeeds and the other fails. By writing the event to an outbox table inside the same database transaction as the business update, then relaying it asynchronously to the broker, the system gets atomic local persistence and reliable eventual publication. It improves consistency, but it also introduces relay infrastructure, deduplication concerns, and delayed visibility.

**Follow-up 1:** How do consumers handle duplicate events from an outbox relay?
**Follow-up 2:** What operational signals would you alert on for a stuck outbox?

**✅ Strong signals:** Identifies dual writes immediately and explains why eventual publication is still acceptable.
**⚠️ Weak signals:** Suggests "write to DB then send to Kafka" as if that is safe enough.

---

<!-- meta group:platform-architecture complexity:4 -->
**Q8: What is a service mesh, and when does it help more than it hurts?**

**Model Answer:** A service mesh moves cross-cutting network concerns such as mTLS, retries, traffic shaping, and telemetry into a dedicated data plane and control plane. It can help at scale when many teams need consistent traffic policy and security, but it adds latency, operational complexity, and another failure domain. A senior answer should weigh standardisation benefits against the cost of running and debugging the mesh itself.

**Follow-up 1:** Which problems should remain in application code even if a mesh is introduced?
**Follow-up 2:** How would you explain sidecar overhead to a platform team?

**✅ Strong signals:** Understands both governance benefits and operational cost.
**⚠️ Weak signals:** Recommends a mesh simply because the company has many microservices.

---

<!-- meta group:architecture-patterns complexity:5 -->
**Q9: What are the main trade-offs of Event Sourcing, and when would you avoid it despite its benefits?**

**Model Answer:** Event Sourcing stores state changes as an append-only sequence of events rather than only the latest snapshot. Benefits include strong auditability, temporal reconstruction, and natural event publication. The trade-offs are schema evolution complexity, replay cost, debugging difficulty, and the need to design projections and invariants carefully. It is powerful for domains where history matters deeply, but it is often unjustified for ordinary CRUD systems.

**Follow-up 1:** How do snapshots change replay cost and operational complexity?
**Follow-up 2:** What makes event versioning hard over several years?

**✅ Strong signals:** Sees both the audit benefits and the long-term operational burden.
**⚠️ Weak signals:** Treats Event Sourcing as a default architecture modern teams should adopt.

---

### 2.4 API Design [Mandatory | Expected: Good | 10 min]

<!-- meta group:resource-design complexity:3 -->
**Q1: Design a REST API for a hotel booking system (entities: Hotel, Room, Booking). Name the endpoints, HTTP methods, and relevant status codes.**

**Model Answer:**
```
GET    /hotels
GET    /hotels/{hotelId}
GET    /hotels/{hotelId}/rooms
GET    /hotels/{hotelId}/rooms/{roomId}
POST   /bookings
GET    /bookings/{bookingId}
PATCH  /bookings/{bookingId}
DELETE /bookings/{bookingId}
GET    /users/{userId}/bookings
```
Use `201 Created` for booking creation with a `Location` header, `404` for missing resources, `409` for room-conflict scenarios, `422` for business-rule violations, and `503` when a downstream dependency makes the operation unavailable.

**Follow-up 1:** How would you model room availability search between two dates?
**Follow-up 2:** How would you make booking creation idempotent?

**✅ Strong signals:** Uses resource-oriented naming, sensible methods, and meaningful status codes.
**⚠️ Weak signals:** Uses POST for everything and cannot distinguish 409 from 422.

---

<!-- meta group:api-reliability complexity:3 -->
**Q2: What is API idempotency and how do you implement it for a payment endpoint?**

**Model Answer:** Idempotency means repeating the same request has the same effect as sending it once. For payments, the usual pattern is an `Idempotency-Key` generated by the client and stored by the server alongside the outcome. On retry, the server returns the stored response instead of charging again. The tricky part is handling concurrent requests with the same key and deciding retention periods that exceed the retry window.

**Follow-up 1:** What happens if two requests with the same key arrive simultaneously?
**Follow-up 2:** How long should idempotency keys be retained?

**✅ Strong signals:** Connects the concept to duplicate-charge prevention and race handling.
**⚠️ Weak signals:** Knows the word but cannot describe any storage or concurrency strategy.

---

<!-- meta group:versioning complexity:3 -->
**Q3: What are the common strategies for versioning a REST API? What are the trade-offs?**

**Model Answer:** URL versioning is explicit and operationally simple, header-based versioning keeps URLs cleaner, and content negotiation is powerful but more complex for tooling and support. The deeper principle is that versioning exists to preserve consumer trust: avoid breaking existing clients and provide a clear deprecation path. Good answers compare not only elegance, but discoverability, caching, routing, and migration cost.

**Follow-up 1:** How do you communicate API deprecation to consumers?
**Follow-up 2:** What is the difference between a breaking and a non-breaking API change?

**✅ Strong signals:** Covers multiple strategies and anchors the discussion in backward compatibility.
**⚠️ Weak signals:** Knows only `/v1` and cannot discuss client impact.

---

<!-- meta group:api-contracts complexity:3 -->
**Q4: What does contract-first API design with OpenAPI change in the delivery workflow?**

**Model Answer:** Contract-first means the team agrees on the interface before implementing handlers, which clarifies ownership, validation rules, status codes, and payloads earlier. OpenAPI also enables client generation, mock servers, and automated contract checks. The trade-off is that the contract becomes a real artifact that must be versioned and reviewed carefully; otherwise teams generate stale docs and pretend they are authoritative.

**Follow-up 1:** How would you review an OpenAPI change in a pull request?
**Follow-up 2:** When is code-first documentation still acceptable?

**✅ Strong signals:** Understands that contract-first changes team workflow, not just documentation output.
**⚠️ Weak signals:** Treats OpenAPI only as something generated at the end.

---

<!-- meta group:versioning complexity:4 -->
**Q5: How do you evolve an API while preserving backward compatibility for existing consumers?**

**Model Answer:** Prefer additive changes first: new optional fields, new endpoints, and new enum values handled safely by clients. Avoid changing semantics silently, repurposing fields, or tightening validation in ways old clients cannot satisfy. Strong teams track consumers, publish deprecation windows, use compatibility tests, and design tolerant readers so the API can evolve without synchronized releases across every dependent system.

**Follow-up 1:** Why are enum changes surprisingly dangerous for some clients?
**Follow-up 2:** How would you detect which consumers still rely on a deprecated field?

**✅ Strong signals:** Talks about compatibility at both schema and consumer-operation levels.
**⚠️ Weak signals:** Thinks adding `/v2` alone solves every compatibility problem.

---

<!-- meta group:protocol-selection complexity:4 -->
**Q6: When would you choose gRPC over REST for service-to-service communication?**

**Model Answer:** gRPC is attractive for high-throughput internal traffic, strict contracts, streaming, and polyglot environments that benefit from generated clients. REST stays attractive for public APIs, human debuggability, caching, and broad tool support. The real decision is not binary; it depends on who the clients are, how much the contract must constrain them, and whether the organisation is ready to support Protobuf tooling and operational visibility around gRPC.

**Follow-up 1:** What is Protobuf and what does a `.proto` file buy you?
**Follow-up 2:** What changes about versioning when the contract is generated code?

**✅ Strong signals:** Frames the choice around clients, tooling, and operational constraints.
**⚠️ Weak signals:** Defaults to one protocol for every use case.

---

<!-- meta group:protocol-selection complexity:4 -->
**Q7: How do you decide between GraphQL and REST for a product with multiple front ends and evolving data needs?**

**Model Answer:** GraphQL shines when different clients need flexible reads over the same graph of data and the cost of over-fetching or coordinating many REST calls is high. REST remains simpler for cacheability, operational visibility, and coarse-grained resource boundaries. GraphQL introduces resolver complexity, N+1 risks, schema governance work, and a different security posture, so the decision should be driven by client needs rather than novelty.

**Follow-up 1:** What causes N+1 problems in GraphQL resolvers?
**Follow-up 2:** How would you enforce field-level authorisation in GraphQL?

**✅ Strong signals:** Understands both client flexibility and backend complexity.
**⚠️ Weak signals:** Treats GraphQL as a universal upgrade from REST.

---

<!-- meta group:api-reliability complexity:4 -->
**Q8: What role does chaos engineering play in API design and operation, and what is a safe first experiment?**

**Model Answer:** Chaos engineering validates resilience assumptions by injecting controlled failure, such as latency, dependency errors, or dropped traffic, and observing whether timeouts, retries, and fallbacks behave as intended. For APIs, a safe start is usually a non-production environment or a tiny canary slice with one carefully chosen dependency and clear rollback criteria. The goal is not disruption for its own sake; it is learning whether the real system matches the architecture diagrams.

**Follow-up 1:** What safeguards should exist before running chaos experiments near production traffic?
**Follow-up 2:** What signals would tell you the experiment found a real design weakness?

**✅ Strong signals:** Treats chaos work as hypothesis-driven resilience validation.
**⚠️ Weak signals:** Equates chaos engineering with randomly shutting things off.

---

### 2.5 Data Storages [Mandatory | Expected: Good | 10 min]

<!-- meta group:transactions complexity:3 -->
**Q1: What are ACID properties? Give a real example where violating one causes a problem.**

**Model Answer:** Atomicity means all-or-nothing, consistency means transactions preserve valid constraints, isolation controls interference between concurrent work, and durability means committed data survives crashes. Good answers ground each property in a concrete failure: lost money in a bank transfer, oversold inventory, or a committed record disappearing after a crash. Senior candidates should also recognise that systems often relax isolation or distribute consistency for performance and availability reasons.

**Follow-up 1:** What anomalies do common isolation levels allow?
**Follow-up 2:** What is a phantom read and which isolation level prevents it?

**✅ Strong signals:** Gives concrete examples and understands where real systems weaken guarantees.
**⚠️ Weak signals:** Recites the acronym without any operational consequence.

---

<!-- meta group:indexing complexity:3 -->
**Q2: Describe B-tree, hash, and covering indexes. When would you use each?**

**Model Answer:** B-tree indexes are the general-purpose default because they support equality, range queries, and ordering. Hash indexes optimise equality lookups but are unsuitable for range scans. Covering indexes include all columns a query needs so the engine can answer from the index alone. The senior-level nuance is balancing read gains against write amplification and storage overhead.

**Follow-up 1:** What is the leftmost-prefix rule for composite indexes?
**Follow-up 2:** Why can too many indexes hurt write-heavy systems?

**✅ Strong signals:** Explains access patterns, not just definitions.
**⚠️ Weak signals:** Recommends indexing every column by default.

---

<!-- meta group:query-optimization complexity:3 -->
**Q3: How do you read and use a database EXPLAIN plan to diagnose a slow query?**

**Model Answer:** Start by checking whether the plan shape matches the intended access path: large sequential scans, unexpected nested loops, or expensive sorts often point to missing indexes or poor cardinality estimates. With `EXPLAIN ANALYZE`, compare estimated rows to actual rows because major divergence usually means stale or misleading statistics. Strong engineers use the plan to reason about data volume, join order, and selectivity rather than treating it as an opaque wall of text.

**Follow-up 1:** What does it mean if the planner estimates 1 row and the actual is 1 million?
**Follow-up 2:** What's the difference between `EXPLAIN` and `EXPLAIN ANALYZE`?

**✅ Strong signals:** Looks for plan shape, row-estimate mismatch, and missing supporting indexes.
**⚠️ Weak signals:** Has never used EXPLAIN and jumps straight to random indexing.

---

<!-- meta group:replication complexity:3 -->
**Q4: What problems do read replicas solve, and what new consistency issues do they introduce?**

**Model Answer:** Read replicas help offload primary databases and improve read scalability, reporting, and geographic distribution. The trade-off is replication lag, which means a write may succeed on the primary while a subsequent read from a replica still shows stale data. Senior engineers should discuss read-after-write expectations, routing rules, and when some queries must stay on the primary despite the availability of replicas.

**Follow-up 1:** How would you handle a user who must immediately see data they just wrote?
**Follow-up 2:** What metrics would you monitor for replica health?

**✅ Strong signals:** Immediately raises lag, consistency windows, and routing strategy.
**⚠️ Weak signals:** Describes replicas only as free scalability.

---

<!-- meta group:distributed-data complexity:4 -->
**Q5: Explain the CAP theorem and give a real-world example of a trade-off decision it drives.**

**Model Answer:** In a partitioned distributed system, the meaningful trade-off is usually consistency versus availability because partition tolerance is not optional. CP systems reject or delay some requests to preserve correctness; AP systems keep responding and reconcile later. The important part is matching that trade-off to the domain: a bank ledger and a shopping cart do not tolerate the same inconsistency window.

**Follow-up 1:** Where does a traditional single-node RDBMS fit into CAP discussions?
**Follow-up 2:** What is BASE and how does it contrast with ACID?

**✅ Strong signals:** Frames CAP as a design trade-off under partitions, not a memorised "pick two."
**⚠️ Weak signals:** Recites the theorem without any domain judgment.

---

<!-- meta group:distributed-data complexity:4 -->
**Q6: How do you evaluate distributed transaction approaches such as 2PC, Saga, and eventual consistency patterns?**

**Model Answer:** Two-phase commit gives stronger coordination but adds latency, coordinator fragility, and reduced availability. Saga and related eventual-consistency patterns favour local commits plus compensation, which scales operationally better but pushes complexity into workflow design, idempotency, and business semantics. A senior engineer should decide based on which invariants are truly cross-service critical and which can tolerate temporary divergence.

**Follow-up 1:** Which failure mode makes 2PC operationally unattractive at scale?
**Follow-up 2:** When is compensation not a realistic substitute for rollback?

**✅ Strong signals:** Compares coordination cost with business-level correctness requirements.
**⚠️ Weak signals:** Recommends one approach universally without discussing invariants.

---

<!-- meta group:partitioning complexity:4 -->
**Q7: When does database sharding become necessary, and what costs arrive with it?**

**Model Answer:** Sharding becomes relevant when a single database node can no longer meet storage, throughput, or tenant-isolation needs even after vertical scaling, indexing, and read replicas. The benefits come with real costs: cross-shard joins are hard, rebalancing is painful, unique constraints become harder, and operational tooling gets more complex. Strong answers discuss shard keys, hotspot risk, and how application behaviour changes once data locality matters.

**Follow-up 1:** What makes a shard key good or dangerous?
**Follow-up 2:** How would you migrate from one shard strategy to another?

**✅ Strong signals:** Talks about data distribution, hotspots, and operational migration cost.
**⚠️ Weak signals:** Suggests sharding as the first response to any slow query.

---

<!-- meta group:storage-internals complexity:4 -->
**Q8: What is write-ahead logging, and why is it fundamental for durability and replication?**

**Model Answer:** Write-ahead logging means changes are recorded in an append-only log before the main data pages are updated. That ordering allows crash recovery because the database can replay or roll back operations after a failure. WAL also underpins replication and point-in-time recovery because the log becomes a durable, ordered stream of changes. Senior candidates should connect WAL to both correctness and operational tooling.

**Follow-up 1:** How does WAL help recover after a crash in the middle of a transaction?
**Follow-up 2:** Why can aggressive durability settings affect latency?

**✅ Strong signals:** Links WAL to crash recovery, replication, and fsync trade-offs.
**⚠️ Weak signals:** Knows the acronym but cannot explain why ordering matters.

---

<!-- meta group:data-modeling complexity:4 -->
**Q9: When are multi-model databases useful, and what risks do they introduce compared with specialised stores?**

**Model Answer:** Multi-model databases are useful when one product genuinely needs document, key-value, graph, or search-style access patterns under a shared operational platform. They can simplify integration and reduce data duplication, but they often make trade-offs in query power, operational maturity, or performance compared with specialised systems. A senior answer should weigh consolidation benefits against the risk of choosing a platform that is mediocre at every critical workload.

**Follow-up 1:** What signals tell you one multi-model platform is enough for the product?
**Follow-up 2:** When is it healthier to keep separate specialised stores?

**✅ Strong signals:** Evaluates fit by workload and operational burden rather than by feature checklist alone.
**⚠️ Weak signals:** Assumes one database product should handle every use case by default.

---

### 2.6 Testing [Mandatory | Expected: Good | 8 min]

<!-- meta group:testing-fundamentals complexity:3 -->
**Q1: What is the difference between white-box and black-box testing? When is each appropriate?**

**Model Answer:** Black-box tests verify externally visible behaviour without caring about implementation details, which makes them resilient to refactoring. White-box tests target internal paths, branches, or state transitions and are useful when specific logic needs precision or error handling must be exercised deliberately. Strong engineers know both styles matter and that good unit tests often stay black-box even when written close to the code.

**Follow-up 1:** What is grey-box testing?
**Follow-up 2:** If implementation changes but behaviour stays the same, should the test break?

**✅ Strong signals:** Applies the distinction to real testing layers rather than textbook definitions.
**⚠️ Weak signals:** Knows only the unit-vs-integration vocabulary.

---

<!-- meta group:testing-strategy complexity:3 -->
**Q2: When does TDD help, and when is it overkill?**

**Model Answer:** TDD helps most when behaviour is clear enough to specify and the design benefits from being exercised from the caller's perspective first. It is less useful during exploratory spikes, integration-heavy glue code, or very UI-driven work where test scaffolding overwhelms the design benefit. A strong answer is pragmatic: use TDD where it improves feedback and design quality, not as a ritual detached from context.

**Follow-up 1:** How does TDD relate to coverage? Does high coverage guarantee good tests?
**Follow-up 2:** How would you apply TDD to a Spring REST controller?

**✅ Strong signals:** Gives a nuanced answer and mentions design feedback, not only defect prevention.
**⚠️ Weak signals:** Says TDD is always right or always wasteful.

---

<!-- meta group:integration-testing complexity:3 -->
**Q3: How do you write an integration test for a service that uses PostgreSQL?**

**Model Answer:** Use Testcontainers so tests run against a real PostgreSQL instance, not an in-memory substitute with different SQL behaviour. Wire the container into Spring with dynamic properties, run migrations, and test the repository or service through real persistence boundaries. The point is to validate dialect-specific SQL, mappings, and transaction behaviour that H2-style shortcuts often hide.

**Follow-up 1:** What is the performance cost of Testcontainers and how do you mitigate it?
**Follow-up 2:** How do you test a service that calls an external REST API?

**✅ Strong signals:** Knows Testcontainers and why a real database matters.
**⚠️ Weak signals:** Defaults to H2 for everything without understanding the mismatch risk.

---

<!-- meta group:test-metrics complexity:3 -->
**Q4: How do you judge test coverage quality rather than just coverage quantity?**

**Model Answer:** Coverage tells you which lines executed, not whether important behaviour was meaningfully asserted. High-quality coverage exercises critical paths, failure modes, boundaries, and business rules with assertions that would fail for the right reasons. Low-quality coverage often comes from shallow happy-path tests that execute code incidentally. Senior engineers treat coverage as a signal, not the target.

**Follow-up 1:** What is a misleading example of 90% coverage?
**Follow-up 2:** How would you review a PR with rising coverage but weak assertions?

**✅ Strong signals:** Separates execution metrics from confidence in behaviour.
**⚠️ Weak signals:** Uses one coverage threshold as a universal proxy for quality.

---

<!-- meta group:testing-strategy complexity:4 -->
**Q5: Describe a testing strategy for a new microservice. What layers do you test and what do you mock?**

**Model Answer:** A balanced strategy usually includes unit tests for core domain logic, repository tests against a real database, API/controller tests for serialization and validation, end-to-end or slice-based integration tests, and contract tests for external consumers if needed. Mock external systems and unstable dependencies; avoid mocking the parts whose behaviour you actually need confidence in, such as your own domain rules or ORM mappings. The senior-level skill is choosing the cheapest layer that still gives trustworthy feedback.

**Follow-up 1:** How do you decide what percentage of coverage is enough?
**Follow-up 2:** What is WireMock and when would you use it?

**✅ Strong signals:** Presents a layered strategy and explains mock boundaries intentionally.
**⚠️ Weak signals:** Says "just write unit tests" or mocks the database by default.

---

<!-- meta group:test-design complexity:4 -->
**Q6: What is property-based testing, and where does it outperform example-based tests?**

**Model Answer:** Property-based testing generates many inputs and checks an invariant, such as reversibility, ordering, or conservation, rather than only a few hand-picked examples. It is especially useful for parsers, algorithms, serialization, and edge-heavy domain rules where surprising inputs expose bugs. The challenge is finding meaningful properties and shrinking failures into examples humans can debug.

**Follow-up 1:** What makes a property weak or misleading?
**Follow-up 2:** Where would property-based testing be unnecessary overhead?

**✅ Strong signals:** Understands invariants and can name domains where random input exploration adds real value.
**⚠️ Weak signals:** Thinks it is just "more unit tests with random numbers."

---

<!-- meta group:contract-testing complexity:4 -->
**Q7: What problem does contract testing with Pact solve in a microservice ecosystem?**

**Model Answer:** Contract testing verifies that a provider and its consumers agree on the interface without needing full end-to-end environments for every change. Consumer-driven contracts are especially useful when multiple clients depend on a service and regressions must be caught early in CI. They do not replace integration testing, but they reduce integration surprises by making the expected request-response contract explicit and executable.

**Follow-up 1:** What kinds of bugs can contract tests miss?
**Follow-up 2:** How do you keep contracts from becoming stale or over-specified?

**✅ Strong signals:** Understands where contract tests fit between unit tests and full integration.
**⚠️ Weak signals:** Thinks Pact eliminates the need for other integration checks.

---

<!-- meta group:performance-testing complexity:4 -->
**Q8: How would you use JMH to benchmark Java code, and why is naive microbenchmarking dangerous?**

**Model Answer:** JMH exists because the JVM optimizes aggressively, which makes handwritten loop timing misleading. It handles warm-up, measurement iterations, forks, and common pitfalls such as dead-code elimination. Senior engineers use it when low-level performance decisions matter, but they also know microbenchmarks answer narrow questions and must be connected back to production workload characteristics before changing architecture.

**Follow-up 1:** What is dead-code elimination in the context of benchmarking?
**Follow-up 2:** Why can a microbenchmark win still fail to improve end-to-end latency?

**✅ Strong signals:** Knows why JMH exists and where benchmark results can mislead.
**⚠️ Weak signals:** Times code with `System.nanoTime()` in a for-loop and calls it done.

---

### 2.7 Software Dev Processes [Mandatory | Expected: Good | 7 min]

<!-- meta group:collaboration complexity:3 -->
**Q1: What makes a code review effective? What should and shouldn't you flag?**

**Model Answer:** Effective reviews focus on correctness, design fit, maintainability, security, and test adequacy. They should avoid style nits that automation can handle and should explain the why behind meaningful comments. At senior level, code review is both a quality gate and a mentoring tool, so tone, prioritisation, and clarity matter as much as technical sharpness.

**Follow-up 1:** How do you handle a code review where you fundamentally disagree with the author?
**Follow-up 2:** What review anti-pattern have you seen and how did you address it?

**✅ Strong signals:** Separates style from substance and treats review as collaborative learning.
**⚠️ Weak signals:** Reviews everything with equal weight or uses review as gatekeeping.

---

<!-- meta group:planning complexity:3 -->
**Q2: How do you estimate a feature? What techniques do you use?**

**Model Answer:** Break work down first, identify risks and unknowns, use relative sizing where the team already has calibration, and communicate ranges rather than false precision. Good estimation includes testing, rollout, coordination, and rework risk, not just the happy-path implementation. Senior engineers also surface which assumptions most threaten the estimate.

**Follow-up 1:** What do you do when you realise mid-sprint that your estimate was wrong?
**Follow-up 2:** How do you estimate something the team has never done before?

**✅ Strong signals:** Uses decomposition, ranges, and risk communication.
**⚠️ Weak signals:** Guesses a date from intuition without exposing assumptions.

---

<!-- meta group:engineering-management complexity:3 -->
**Q3: How do you approach managing technical debt?**

**Model Answer:** Technical debt should be treated as an investment trade-off, not a moral failure. Senior engineers distinguish intentional shortcuts from accidental degradation, document the debt, and translate its cost into delivery impact, incident rate, or change friction so product partners can prioritise it rationally. The goal is not zero debt; it is conscious, visible debt with a plan.

**Follow-up 1:** How do you convince a product manager to prioritise technical debt?
**Follow-up 2:** What's the difference between refactoring and rewriting?

**✅ Strong signals:** Quantifies impact and explains how debt affects delivery.
**⚠️ Weak signals:** Either ignores debt entirely or wants to stop all feature work to "clean everything up."

---

<!-- meta group:decision-records complexity:3 -->
**Q4: What is an ADR, and when does writing one improve engineering decisions?**

**Model Answer:** An Architecture Decision Record captures a significant technical decision, its context, the chosen option, and the trade-offs or alternatives considered. ADRs are most useful when the decision will affect multiple teams, endure for a long time, or be questioned later. They reduce rediscovery and help newcomers understand why the system looks the way it does, provided they stay short and current.

**Follow-up 1:** What decisions are too small to justify an ADR?
**Follow-up 2:** How do you keep ADRs from becoming stale documentation?

**✅ Strong signals:** Sees ADRs as decision memory, not bureaucracy.
**⚠️ Weak signals:** Wants an ADR for every minor code choice or sees no value in recording rationale.

---

<!-- meta group:quality-metrics complexity:4 -->
**Q5: What SonarQube metrics matter most and which should you be cautious about relying on?**

**Model Answer:** Security issues, likely runtime bugs, and severe maintainability findings usually deserve the most attention because they change risk materially. Coverage and Sonar's debt estimates are useful signals but weak as standalone goals. A senior answer should explain that quality gates must fit the project context and that tool output supports engineering judgment rather than replacing it.

**Follow-up 1:** What is a quality gate and how would you configure one for a new service?
**Follow-up 2:** How do you handle false positives without training the team to ignore the tool?

**✅ Strong signals:** Prioritises risk-bearing findings and is sceptical of simplistic coverage targets.
**⚠️ Weak signals:** Treats a green dashboard as proof of good engineering.

---

<!-- meta group:delivery-metrics complexity:4 -->
**Q6: What do DORA metrics measure, and how would you stop a team from gaming them?**

**Model Answer:** DORA metrics track delivery throughput and stability through deployment frequency, lead time for changes, change failure rate, and time to restore service. They are useful because they connect engineering process to outcome, but they are easy to game if used as a simplistic scorecard. The right use is trend analysis plus context: improving flow and resilience, not pressuring teams into smaller but riskier changes or hiding incidents.

**Follow-up 1:** Which DORA metric tends to get distorted most easily?
**Follow-up 2:** How would you explain a worsening change failure rate during a necessary platform migration?

**✅ Strong signals:** Understands both the value and the behavioural distortions metrics can create.
**⚠️ Weak signals:** Treats DORA as a leaderboard with no nuance.

---

<!-- meta group:incident-processes complexity:4 -->
**Q7: What makes a postmortem genuinely blameless, and why does that matter?**

**Model Answer:** A blameless postmortem focuses on system conditions, decision context, and process gaps rather than assigning personal fault. That matters because people hide information when they expect punishment, which makes the organisation learn less from the incident. The goal is not absence of accountability; it is creating conditions where root causes, contributing factors, and durable fixes can be discussed honestly.

**Follow-up 1:** How do you keep "blameless" from becoming "nobody owns the fix"?
**Follow-up 2:** What signals show the team is not psychologically safe during incident review?

**✅ Strong signals:** Balances psychological safety with clear action ownership.
**⚠️ Weak signals:** Equates blamelessness with avoiding hard conversations.

---

<!-- meta group:org-design complexity:4 -->
**Q8: When does it make sense to create an internal platform team, and what failure mode should you watch for?**

**Model Answer:** A platform team makes sense when many product teams repeatedly solve the same infrastructure, deployment, security, or developer-experience problems. The platform should provide paved roads and self-service capabilities, not become a ticket queue that recentralises delivery. The failure mode to watch for is building a platform nobody wants because it optimises for platform-team preferences rather than developer usability.

**Follow-up 1:** What metrics would show whether the platform is actually helping teams?
**Follow-up 2:** How do you prevent the platform team from becoming a bottleneck?

**✅ Strong signals:** Understands platform engineering as product thinking for internal users.
**⚠️ Weak signals:** Defines success by tool creation rather than adoption and reduced friction.

---

### 2.8 Infrastructure [Mandatory | Expected: Good | 5 min]

<!-- meta group:containers complexity:3 -->
**Q1: What are Docker multi-stage builds and why do you use them?**

**Model Answer:** Multi-stage builds separate build-time tooling from runtime artifacts by using more than one `FROM` stage in the Dockerfile. That reduces final image size, attack surface, and pull time because the runtime image contains only what is needed to execute the application. Senior candidates should also mention reproducibility, cache efficiency, and the importance of not baking secrets or unnecessary tools into the shipped image.

**Follow-up 1:** What is a distroless image and when would you use it?
**Follow-up 2:** How do you avoid leaking secrets during image builds?

**✅ Strong signals:** Understands build/runtime separation and security implications.
**⚠️ Weak signals:** Focuses only on syntax and cannot explain why image minimisation matters.

---

<!-- meta group:cloud-models complexity:3 -->
**Q2: What is the difference between IaaS, PaaS, and managed services? Give an example of when you'd choose each.**

**Model Answer:** IaaS gives the most control and the most operational responsibility, PaaS abstracts more of the runtime to speed delivery, and managed services offload a specific capability such as databases or queues almost completely. The decision depends on how much differentiation the infrastructure layer creates versus how much undifferentiated operational work it adds. Strong answers give examples and discuss vendor coupling alongside productivity.

**Follow-up 1:** Where does FaaS/serverless fit in this model?
**Follow-up 2:** What are the risks of leaning too heavily on managed services?

**✅ Strong signals:** Distinguishes control from operational burden with concrete examples.
**⚠️ Weak signals:** Treats the categories as interchangeable cloud terminology.

---

<!-- meta group:kubernetes-basics complexity:3 -->
**Q3: Explain Kubernetes pods, deployments, and services. How do they relate?**

**Model Answer:** Pods are the runtime units that hold one or more containers, deployments manage the desired replica set and rolling updates, and services provide stable network access to matching pods. The key relationship is declarative orchestration: deployments ensure pods exist, and services route traffic to the right group through labels. Candidates should also know that pods are ephemeral and should not be treated like pets.

**Follow-up 1:** What is the difference between a liveness probe and a readiness probe?
**Follow-up 2:** How does Kubernetes perform a rolling deployment?

**✅ Strong signals:** Explains all three clearly and understands selector-based routing.
**⚠️ Weak signals:** Confuses pods with containers or services with deployments.

---

<!-- meta group:kubernetes-operations complexity:4 -->
**Q4: How does the Kubernetes Horizontal Pod Autoscaler work, and what common mistakes make it ineffective?**

**Model Answer:** HPA scales replica count based on observed metrics such as CPU, memory, or custom application signals. It works best when requests and limits are sensible, startup and readiness behaviour are understood, and the chosen metric actually reflects user-facing load. Common mistakes include autoscaling on the wrong metric, ignoring downstream bottlenecks such as databases, and forgetting that more pods do not help if the application is single-threaded or the queue is elsewhere.

**Follow-up 1:** When would a custom metric be better than CPU for HPA?
**Follow-up 2:** Why can autoscaling amplify instability if readiness is misconfigured?

**✅ Strong signals:** Connects scaling logic to workload characteristics and bottlenecks.
**⚠️ Weak signals:** Thinks HPA is a universal fix for latency.

---

<!-- meta group:service-runtime complexity:4 -->
**Q5: What is the sidecar pattern, and when is it worth the extra operational overhead?**

**Model Answer:** A sidecar places a companion container alongside the main application container to provide supporting behaviour such as proxying, log shipping, secret refresh, or service-mesh functions. It is useful when cross-cutting runtime concerns must be standardised independently of the application code, but it adds resource overhead and more moving parts to debug. Strong engineers weigh the benefit of standardisation against the cost of every pod becoming more complex.

**Follow-up 1:** What kinds of problems should stay inside the application instead of moving to a sidecar?
**Follow-up 2:** How does a sidecar affect startup sequencing and observability?

**✅ Strong signals:** Understands both the benefits and the debugging cost of sidecars.
**⚠️ Weak signals:** Recommends sidecars for any reusable functionality.

---

<!-- meta group:security-ops complexity:4 -->
**Q6: How do you manage secrets in containerised and Kubernetes-based systems without leaking them into images or source control?**

**Model Answer:** Secrets should be injected at runtime through a controlled mechanism such as a secrets manager, Kubernetes Secrets with additional controls, or an external operator that synchronises them securely. They should not be baked into images, committed to source, or passed casually through build logs. Senior answers also cover rotation, access policy, auditability, and how developers work locally without normalising bad practices.

**Follow-up 1:** What are the limits of plain Kubernetes Secrets from a security perspective?
**Follow-up 2:** How would you rotate a database password with minimal downtime?

**✅ Strong signals:** Talks about runtime injection, rotation, and audit policy.
**⚠️ Weak signals:** Mentions only environment variables and ignores secret lifecycle.

---

<!-- meta group:deployment-strategies complexity:4 -->
**Q7: Blue-green vs canary deployments — what trade-offs drive the choice?**

**Model Answer:** Blue-green switches traffic between two full environments, which simplifies rollback but can cost more infrastructure and hide gradual-failure signals until cutover. Canary releases shift a small percentage of traffic first, which reduces blast radius and improves learning but requires stronger observability and rollout control. The right choice depends on rollback needs, traffic patterns, data compatibility, and the organisation's release maturity.

**Follow-up 1:** What makes rollback harder when the new version changes data format?
**Follow-up 2:** What metrics must be in place before canarying safely?

**✅ Strong signals:** Connects rollout strategy to risk management and observability.
**⚠️ Weak signals:** Picks a strategy solely by fashion or tooling availability.

---

### 2.9 Modern VCS [Optional | Expected: Good | 5 min if time allows]

<!-- meta group:git-workflows complexity:3 -->
**Q1: Git rebase vs merge — trade-offs and when to prefer each?**

**Model Answer:** Merge preserves the branch topology and does not rewrite shared history, which makes it the safe default for public branches. Rebase rewrites commits onto a new base, producing a cleaner linear history but changing SHAs and therefore requiring discipline around when it is safe. Strong answers explain not just the commands, but the social contract around shared branches and reviewability.

**Follow-up 1:** What is `git cherry-pick` and when would you use it?
**Follow-up 2:** Why is rebasing a shared branch dangerous?

**✅ Strong signals:** Understands history rewriting, local cleanup, and collaboration risk.
**⚠️ Weak signals:** Advocates one command universally without team-context reasoning.

---

<!-- meta group:branching-strategies complexity:4 -->
**Q2: Trunk-based development vs Gitflow — what organisational conditions make one healthier than the other?**

**Model Answer:** Trunk-based development works well when teams integrate frequently, keep changes small, and rely on strong automation plus feature flags. Gitflow can help when release trains, long-lived support branches, or organisational controls require more explicit branching structure, but it also increases merge debt and slows feedback. Senior engineers should tie the choice to deployment cadence, release governance, and CI maturity instead of personal preference.

**Follow-up 1:** What role do feature flags play in trunk-based development?
**Follow-up 2:** How does long-lived branching affect integration risk?

**✅ Strong signals:** Connects branching strategy to release process and integration frequency.
**⚠️ Weak signals:** Chooses a workflow because "that's what I've always used."

---

### 2.10 CI/CD [Optional | Expected: Entry | 5 min if time allows]

<!-- meta group:ci-basics complexity:3 -->
**Q1: What does a good CI pipeline include?**

**Model Answer:** A healthy CI pipeline checks out code, restores dependencies efficiently, builds, runs fast tests first, runs slower tests in parallel where possible, and enforces essential quality and security checks before producing deployable artifacts. The key principles are fast feedback, determinism, and treating a broken pipeline as urgent because it blocks the whole team. A strong answer also mentions that developers should be able to reproduce pipeline behaviour locally.

**Follow-up 1:** What is a shift-left approach to security in CI?
**Follow-up 2:** Why is flaky CI more damaging than slightly slow CI?

**✅ Strong signals:** Focuses on feedback quality, ordering, and reproducibility.
**⚠️ Weak signals:** Describes CI only as "run unit tests on push."

---

<!-- meta group:cd-strategies complexity:4 -->
**Q2: What distinguishes a mature deployment pipeline from a pipeline that only builds artifacts?**

**Model Answer:** A mature deployment pipeline handles promotion across environments, policy checks, rollback or progressive delivery, environment-specific configuration, and evidence that the deployed version is healthy. Building artifacts is only the start; CD maturity is about making release operations repeatable and low-risk. Strong answers connect deployment automation to observability, approvals where needed, and safe release strategies such as canary or blue-green.

**Follow-up 1:** What evidence would you require before automatically promoting to production?
**Follow-up 2:** How do you keep environment drift from undermining the pipeline?

**✅ Strong signals:** Treats deployment as controlled change management, not just artifact movement.
**⚠️ Weak signals:** Assumes CD is automatic once a Docker image exists.

---

### 2.11 AI-Augmented Engineering [Mandatory | Expected: Good | 8 min]

<!-- meta group:prompt-engineering complexity:3 -->
**Q1: How would you design prompts for an AI architecture review so the output stays constrained, auditable, and useful to senior engineers?**

**Model Answer:** A good prompt defines the system context, the review objective, explicit constraints, the acceptable evidence sources, and the output format. For architecture review, I would ask the model to enumerate assumptions, identify trade-offs, separate observations from recommendations, and flag uncertainty explicitly. The key senior concern is making the review traceable and bounded so engineers can verify or reject it rather than treating it as authoritative architecture advice.

**Follow-up 1:** What constraints would you add to stop the model from giving generic best-practice noise?
**Follow-up 2:** How would you ask the model to surface uncertainty instead of bluffing?

**✅ Strong signals:** Talks about context, constraints, output schema, and verifiability.
**⚠️ Weak signals:** Treats prompt engineering as clever wording instead of system design for reliable output.

---

<!-- meta group:agentic-workflows complexity:3 -->
**Q2: Where do AI agents fit in an automated code review pipeline, and where should human reviewers still stay in the loop?**

**Model Answer:** AI agents are useful for routine checks such as summarising diffs, pointing reviewers to likely risky files, classifying changes, and flagging probable policy violations before human review begins. Humans should still own correctness, architectural fit, subtle security concerns, and trade-offs that depend on team context. The best pipeline makes AI a force multiplier for reviewer attention rather than a replacement for engineering judgment.

**Follow-up 1:** What kinds of review comments should an AI agent be prevented from posting automatically?
**Follow-up 2:** How would you measure whether the agent is improving review quality instead of adding noise?

**✅ Strong signals:** Places AI in a support role and defines clear review boundaries.
**⚠️ Weak signals:** Proposes replacing human review with automated comments wholesale.

---

<!-- meta group:ai-risk complexity:3 -->
**Q3: How do you assess the security implications of AI-generated dependency configurations?**

**Model Answer:** I would treat AI-generated dependency files as untrusted suggestions and review them for version pinning, transitive-risk expansion, license issues, unsafe repositories, and insecure defaults. I would also validate whether the generated combination matches the target runtime and whether the model invented deprecated or vulnerable packages. The senior-level point is that dependency configuration is part of the supply chain, so convenience does not reduce the need for provenance and policy controls.

**Follow-up 1:** What automated checks would you require before accepting the generated configuration?
**Follow-up 2:** Why are "latest version" recommendations sometimes dangerous?

**✅ Strong signals:** Frames dependency generation as a supply-chain security problem.
**⚠️ Weak signals:** Assumes generated configs are safe if the code compiles.

---

<!-- meta group:agentic-workflows complexity:4 -->
**Q4: How would you design a workflow where an AI agent handles routine PR checks without creating hidden risk?**

**Model Answer:** I would constrain the agent to deterministic inputs, narrow responsibilities, explicit tools, and structured outputs such as checklists or risk summaries. The workflow should log prompts, artifacts, and decisions, require human approval for any state-changing action, and include feedback loops to measure false positives and false negatives. The goal is to automate repetitive triage while making the system observable enough that engineers can trust but verify it.

**Follow-up 1:** Which PR checks are safe to automate first, and which should stay human-reviewed?
**Follow-up 2:** How would you stop the agent from silently drifting in quality over time?

**✅ Strong signals:** Talks about scope control, audit trails, and measurable failure modes.
**⚠️ Weak signals:** Gives the agent broad autonomy with little monitoring or rollback.

---

<!-- meta group:ai-risk complexity:4 -->
**Q5: A senior engineer proposes replacing the team's normal test-writing practice with AI-generated tests. How do you evaluate the proposal?**

**Model Answer:** I would evaluate it by asking what problem we are solving: speed, coverage, onboarding, or design feedback. AI can accelerate test scaffolding and broaden edge-case ideas, but replacing human test design entirely risks shallow assertions, overfitting to implementation, and false confidence from large volumes of weak tests. I would pilot it with clear quality metrics, code-review expectations, and ownership rules rather than turning it into a blanket process change.

**Follow-up 1:** What metrics would convince you the experiment is helping rather than hurting?
**Follow-up 2:** Where are AI-generated tests most likely to fail silently?

**✅ Strong signals:** Separates test quantity from test quality and proposes a measured experiment.
**⚠️ Weak signals:** Accepts or rejects the idea on principle without defining evaluation criteria.

---

<!-- meta group:ai-risk complexity:4 -->
**Q6: What governance practices should exist around AI-generated infrastructure-as-code?**

**Model Answer:** AI-generated IaC should be reviewed under the same or stricter controls as hand-written infrastructure because it can encode security, networking, and cost mistakes at scale. Governance should include policy-as-code checks, environment guardrails, approval boundaries, provenance logging, and clear ownership for generated changes. The key is to make generation auditable and reversible instead of allowing opaque infrastructure mutations into the deployment path.

**Follow-up 1:** Which infrastructure changes should never be auto-applied from generated output?
**Follow-up 2:** How would you audit whether AI-generated IaC is increasing operational risk over time?

**✅ Strong signals:** Covers guardrails, approvals, and traceability for generated infrastructure changes.
**⚠️ Weak signals:** Treats IaC generation as low-risk because the files are still text in Git.

---

<!-- meta group:prompt-engineering complexity:4 -->
**Q7: How would you structure prompt chaining for a complex refactoring task, and what pitfalls would you watch for?**

**Model Answer:** I would break the task into stages: codebase understanding, constraint extraction, proposed plan, implementation steps, and verification criteria. Each step should pass only the necessary context forward and require the model to restate assumptions, unresolved ambiguities, and the evidence it used. The biggest pitfalls are context drift, hidden assumptions propagating through the chain, and output that looks coherent while violating a requirement introduced earlier.

**Follow-up 1:** When does prompt chaining become worse than a simpler human-driven workflow?
**Follow-up 2:** How would you validate that the later steps still respect the original constraints?

**✅ Strong signals:** Designs chained prompts as a controlled workflow with validation checkpoints.
**⚠️ Weak signals:** Assumes splitting one big prompt into many smaller ones automatically improves reliability.

---

<!-- meta group:agentic-workflows complexity:4 -->
**Q8: What are the benefits and risks of AI-assisted incident response?**

**Model Answer:** AI can help summarise alerts, correlate logs, propose likely failure domains, and draft incident timelines faster than humans working from scratch. The risks are overconfidence, hallucinated root causes, and accelerated spread of bad decisions during a high-pressure event. A mature approach keeps humans in command, uses AI for bounded analysis and summarisation, and preserves a clear evidence trail for every recommendation surfaced during the incident.

**Follow-up 1:** What incident tasks would you explicitly forbid an AI agent from taking autonomously?
**Follow-up 2:** How would you verify an AI-suggested mitigation before applying it?

**✅ Strong signals:** Uses AI to accelerate analysis while keeping high-risk actions under human control.
**⚠️ Weak signals:** Lets AI drive production remediation without evidence or supervision.

---

## Phase 3 — Practical Tasks (20 min)

---

### Task 1: REST API Design (10 min)

**Give to candidate:**
> Design a REST API for a simple e-commerce order service. Entities: Order, OrderItem, Product. Define: endpoints, HTTP methods, request/response structure for at least 2 endpoints, HTTP status codes, and at least one consideration for separating read from write operations.

**Model Solution:**
```
# Command endpoints (writes)
POST   /orders                    → 201 Created + Location: /orders/{id}
PATCH  /orders/{orderId}/status   → 200 (e.g., CONFIRMED → SHIPPED)
DELETE /orders/{orderId}          → 204 (cancel if pending)

# Query endpoints (reads)
GET    /orders/{orderId}          → 200 / 404
GET    /orders?userId=X&status=Y  → 200 paginated list
GET    /orders/{orderId}/items    → 200

# Request body for POST /orders:
{
  "userId": "abc-123",
  "items": [
    { "productId": "p-1", "quantity": 2 }
  ],
  "shippingAddress": { ... }
}

# Status codes:
201 Created        – order placed
400 Bad Request    – invalid input
409 Conflict       – product out of stock
422 Unprocessable  – business rule violation
```
CQRS consideration: separate OrderCommandService (writes) from OrderQueryService (reads) at service layer, allowing independent scaling and different data models (e.g., denormalised read model in Elasticsearch).

**Evaluation criteria:**
- ✅ Correct HTTP methods (POST for create, PATCH for status update, GET for reads)
- ✅ Correct status codes (201 vs 200, 409 vs 400)
- ✅ Sensible resource naming (plural nouns, no verbs)
- ✅ Mentions separation of read/write concerns even if informally
- ⚠️ Uses POST for all operations
- ⚠️ Returns 200 for resource creation instead of 201
- ⚠️ No thought given to error responses or edge cases

**Time:** 10 minutes

---

### Task 2: Concurrency Bug Fix (5 min)

**Give to candidate:**
```java
public class Counter {
    private int count = 0;

    public void increment() {
        count++; // called from multiple threads
    }

    public int getCount() {
        return count;
    }
}
```
> This code is used in a multi-threaded environment. What's wrong with it and how do you fix it?

**Model Solution:**
`count++` is not atomic — it is read-modify-write (3 operations). Two threads can read the same value simultaneously, both increment, and both write back — losing one increment.

Fix option 1 (best for counters):
```java
import java.util.concurrent.atomic.AtomicInteger;

public class Counter {
    private final AtomicInteger count = new AtomicInteger(0);

    public void increment() {
        count.incrementAndGet();
    }

    public int getCount() {
        return count.get();
    }
}
```
Fix option 2 (synchronized — higher overhead):
```java
public synchronized void increment() { count++; }
public synchronized int getCount() { return count; }
```

**Evaluation criteria:**
- ✅ Identifies read-modify-write non-atomicity
- ✅ Knows AtomicInteger is preferred over synchronized for this case
- ✅ Explains CAS vs locking trade-off when asked
- ⚠️ Only adds volatile (doesn't fix the atomicity problem)
- ⚠️ Doesn't know why count++ is non-atomic

**Time:** 5 minutes

---

### Task 3: SQL Query Optimisation (5 min)

**Give to candidate:**
```sql
SELECT u.name, COUNT(o.id) as order_count
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
WHERE o.created_at > '2024-01-01'
GROUP BY u.name
ORDER BY order_count DESC;
```
> This query runs slowly on a users table with 1M rows and an orders table with 50M rows. Identify the issues and propose optimisations.

**Model Solution:**
Issue 1: The `WHERE o.created_at > '2024-01-01'` filter on a LEFT JOIN column filters out NULLs, making it effectively an INNER JOIN — misleading intent.

Issue 2: No index on `orders(user_id, created_at)` — causes a full scan of 50M rows.

Issue 3: `GROUP BY u.name` is not unique — could cause incorrect grouping if names are not unique. Should group by `u.id`.

Optimised query:
```sql
SELECT u.name, COUNT(o.id) as order_count
FROM users u
INNER JOIN orders o ON u.id = o.user_id
   AND o.created_at > '2024-01-01'
GROUP BY u.id, u.name
ORDER BY order_count DESC;
```
Add index: `CREATE INDEX idx_orders_user_date ON orders(user_id, created_at);`

This is a covering index for the JOIN + filter, allowing an index range scan instead of a full table scan.

**Evaluation criteria:**
- ✅ Identifies the LEFT JOIN + WHERE filter logical issue
- ✅ Recommends a composite index on (user_id, created_at)
- ✅ Mentions GROUP BY should use the primary key
- ⚠️ Doesn't know what a covering index is
- ⚠️ Suggests "just add an index to created_at" without considering the composite

**Time:** 5 minutes

---

## Phase 4 — Behavioral Questions (7 min)

**Q1: Tell me about a time you disagreed with a technical decision made by your tech lead or architect. What did you do?**
- **Good patterns:** Raised the concern constructively (in private first), presented data/evidence for their position, accepted the decision when overruled while noting the concern, revisited with new data when relevant
- **Weak patterns:** Just complied without voicing concerns; went over the tech lead's head immediately; still resentful about it

**Q2: Describe a wrong architectural decision you made. How did you discover it and what did you do?**
- **Good patterns:** Specific example, owns the mistake clearly, explains the discovery (monitoring, code review, production incident), describes the remediation, shares what they learned
- **Weak patterns:** Can't think of one ("I haven't made serious mistakes"); blames requirements changing; no lesson articulated

**Q3: How have you helped a junior developer improve their code quality?**
- **Good patterns:** Specific example, patient approach (explains why, not just what), uses code review constructively, created a safe environment for questions
- **Weak patterns:** "I just review their PRs"; "I told them what to fix"; no evidence of mentoring

**Q4: How did you handle introducing a new technology or framework to your team?**
- **Good patterns:** Proof of concept first, got team buy-in, considered the learning curve, documented the decision, evaluated alternatives
- **Weak patterns:** "I just started using it"; didn't consider team impact; no evaluation process

**Q5: Describe how you've handled a production incident. What was your role?**
- **Good patterns:** Structured response (detect → triage → mitigate → root cause → prevent recurrence), owns their part, describes the post-mortem and preventive action taken
- **Weak patterns:** Vague ("we fixed it"); no structured approach; blames others; no preventive measure added

---

## Phase 5 — Wrap-Up (5 min)

Allow the candidate 3–4 minutes to ask questions. Note the quality of their questions — strong Senior candidates ask substantive questions.

**Examples of questions strong Senior candidates ask:**
1. "What does the tech stack look like, and where do you see the most technical complexity in the system?"
2. "How is the team structured — do engineers own services end to end, or is there a separate ops team?"
3. "What does the incident response process look like? How does the team handle on-call?"
4. "Is there a technical roadmap for the next 6 months — are there any major architectural decisions coming up?"
5. "What does career growth look like from Senior — is there a defined path to Lead or Architect?"

**Closing note for interviewer:**
> "Thank you — that covers everything I wanted to go through today. We'll be in touch within [X] business days with feedback. Do you have any final questions for me?"

---

## Phase 6 — Assessment Template

```
CANDIDATE: _______________  DATE: ___________  INTERVIEWER: _______________
LEVEL ASSESSED: Senior (TE08)

TECHNICAL SCORES  (1=Zero | 2=Basic | 3=Entry | 4=Average | 5=Good | 6=Expert)
┌──────────────────────────────────┬────────┬──────────┬──────────────────────┐
│ Area                             │ Score  │ Expected │ Notes                │
├──────────────────────────────────┼────────┼──────────┼──────────────────────┤
│ Java Core                        │  /6    │ 5 (Good) │                      │
│ Frameworks & Spring              │  /6    │ 5 (Good) │                      │
│ Data Storages                    │  /6    │ 5 (Good) │                      │
│ Architecture & Design            │  /6    │ 5 (Good) │                      │
│ Testing                          │  /6    │ 5 (Good) │                      │
│ API Design                       │  /6    │ 5 (Good) │                      │
│ Software Dev Processes           │  /6    │ 5 (Good) │                      │
│ Infrastructure                   │  /6    │ 5 (Good) │                      │
│ Modern VCS (optional)            │  /6    │ 5 (Good) │                      │
│ CI/CD (optional)                 │  /6    │ 3 (Entry)│                      │
└──────────────────────────────────┴────────┴──────────┴──────────────────────┘
Mandatory Areas Average: ___ / 6

SOFT SKILLS (1–5)
Communication:      ___ / 5
Problem-Solving:    ___ / 5
Culture Fit:        ___ / 5

OVERALL SCORE = (Mandatory avg/6 × 5 × 0.50) + (Problem-solving × 0.30)
              + (Communication × 0.10) + (Culture fit × 0.10)
             = ___

MINIMUM TO HIRE AS SENIOR: Mandatory areas avg ≥ 4.5, no mandatory area < 4

SENIORITY RECOMMENDATION:
  [ ] Hire as Senior   [ ] Hire as Middle (strong Middle, not yet Senior)   [ ] No Hire

HIRE DECISION:  [ ] Hire   [ ] No Hire   [ ] On Hold (pending calibration)

JUSTIFICATION (min 2–3 sentences):
________________________________________________________________
________________________________________________________________

RED FLAGS OBSERVED (be specific):
________________________________________________________________

STANDOUT STRENGTHS (be specific):
________________________________________________________________
```
