# Java Technical Interview Guide — Middle Level (TE06)

---

## PHASE 0 — GUIDE HEADER

### Purpose
Validate solid **working knowledge** and **practical application skills** for a Middle Java Developer (TE06, 2–4 years experience). The goal is not to test whether the candidate can recite definitions, but whether they can **apply** concepts to real-world problems, make trade-off decisions, and collaborate effectively on a team.

### Expected Competencies

| Area                      | Proficiency Expected |
|---------------------------|----------------------|
| Java Core                 | Average (4/6)        |
| Frameworks & Spring       | Average (4/6)        |
| Data Storages             | Average (4/6)        |
| Architecture & Design     | Average (4/6)        |
| Testing                   | Average (4/6)        |
| API Design                | Average (4/6)        |
| Infrastructure            | Entry (3/6)          |
| SW Dev Processes          | Entry (3/6)          |
| Modern VCS                | Average (4/6)        |
| CI/CD                     | Basic (2/6)          |

### Evaluation Criteria
- **Focus on application, not recitation.** Can the candidate solve a problem using the concept, not just define it?
- Look for **reasoning and trade-off awareness**: can they explain why they chose one approach over another?
- Assess **collaboration signals**: how do they talk about teamwork, code reviews, and disagreements?
- Evaluate **self-awareness**: do they know what they don't know?
- Give credit for **asking clarifying questions** on practical tasks — it shows engineering maturity.

### 🚩 Red Flags

1. 🚩 Cannot explain a concept they claim to use daily (e.g., says "I use @Transactional everywhere" but cannot explain propagation).
2. 🚩 Struggles to write even a basic unit test without heavy prompting — testing is non-negotiable at this level.
3. 🚩 Has no opinion on code reviews: says "I just approve whatever" or "I never comment on others' code."
4. 🚩 Cannot describe the N+1 problem or any database optimization they have applied in a real project.
5. 🚩 Dismisses design patterns as "overengineering" without being able to justify when patterns are and aren't appropriate.
6. 🚩 Cannot explain the difference between `git merge` and `git rebase` in practical terms.
7. 🚩 Blames others (teammates, managers, tools) for every challenge or failure — no personal accountability.

### Interview Duration & Time Budget

| Phase                          | Duration     |
|--------------------------------|--------------|
| Phase 1 — Opening              | 5 min        |
| Phase 2 — Technical Deep Dive  | 50 min       |
| Phase 3 — Practical Tasks      | 15 min       |
| Phase 4 — Behavioral Questions | 5 min        |
| Phase 5 — Wrap-Up              | 3 min        |
| **Total**                      | **~78 min**  |

---

## PHASE 1 — OPENING & ICE-BREAKERS (5 min)

> **Goal:** Put the candidate at ease, get context on their current work, and calibrate the depth of follow-up questions.

---

**Q1: Tell me about the project you're currently working on — what's the architecture and what's your role?**

- **Purpose:** Understand real-world context, assess how well they understand the system they work in.
- **Tip:** Listen for whether they can describe the architecture clearly (layers, communication style, deployment). Vague answers like "we build web apps" are a weak signal.

---

**Q2: What's the most technically challenging problem you've solved in the last six months?**

- **Purpose:** Assess problem-solving depth and technical ambition.
- **Tip:** Follow up with "How did you arrive at that solution?" to see if it was deliberate or accidental.

---

**Q3: How does your team handle code reviews — what do you typically look for when reviewing a colleague's PR?**

- **Purpose:** Gauge collaboration maturity and code quality awareness.
- **Tip:** Strong candidates mention readability, correctness, test coverage, and design. Weak candidates say "I just check if it compiles."

---

**Q4: Which Spring modules or libraries do you use most, and which one do you feel most confident in?**

- **Purpose:** Anchor the technical conversation to familiar territory and set expectations for follow-up depth.
- **Tip:** Use this to decide whether to go deeper on Spring Data, Security, or Batch in Phase 2.

---

**Q5: Is there anything about your current tech stack or team practices that you'd like to change if you could?**

- **Purpose:** Reveal critical thinking, intellectual ownership, and communication style.
- **Tip:** Look for constructive answers with reasoning. Purely negative responses without suggestions are a yellow flag.

---

## PHASE 2 — TECHNICAL DEEP DIVE (50 min)

---

### 2.1 Java Core
**[Mandatory | Expected: Average (4/6) | 10 min]**

---

<!-- meta group:collections complexity:2 -->
**Q1. What is the difference between ArrayList and LinkedList? When would you use each?**

**Model Answer:** ArrayList is backed by a dynamic array, so random access by index is O(1) and appending is usually fast. LinkedList is backed by linked nodes, so insertions and removals at the ends are cheap, but random access is O(n) because it must traverse nodes. In most real-world Java applications, ArrayList is the default choice because it is cache-friendly and has lower per-element overhead. LinkedList is only useful when you truly do frequent inserts or removals at both ends, and even then ArrayDeque is often the better option.

**Follow-up 1:** What is the difference between ArrayList and ArrayDeque?
**Follow-up 2:** How does ArrayList resize itself when capacity is exceeded?

**✅ Strong signals:**
- Knows ArrayList is usually the default collection for lists in application code.
- Notes that ArrayDeque is usually better than LinkedList for queue-like operations.
- Mentions that ArrayList grows automatically and that resizing has a copying cost.

**⚠️ Weak signals:**
- Recommends LinkedList for general-purpose use without justification.
- Cannot explain why LinkedList random access is slow.
- Has never thought about memory overhead or CPU cache locality.

---

<!-- meta group:collections complexity:2 -->
**Q2. What is the difference between HashMap and TreeMap? When would you use each?**

**Model Answer:** HashMap is a hash-table-based map with O(1) average-time get/put/remove operations and no guaranteed ordering. TreeMap is backed by a red-black tree, so get/put/remove are O(log n), but keys are always sorted according to natural order or a Comparator. Use HashMap when you care about fast lookup and key order does not matter. Use TreeMap when you need sorted iteration, range queries, or operations like headMap, tailMap, and subMap. LinkedHashMap sits in the middle by preserving insertion order while keeping near-HashMap performance.

**Follow-up 1:** What is the time complexity of HashMap operations in the worst case?
**Follow-up 2:** What is the difference between HashMap and LinkedHashMap?

**✅ Strong signals:**
- Knows TreeMap is sorted and supports range queries.
- Mentions LinkedHashMap for predictable iteration order.
- Understands average-case vs worst-case behavior in HashMap.

**⚠️ Weak signals:**
- Cannot explain what ordering TreeMap provides.
- Thinks TreeMap is always faster because it is "sorted."
- Has never used LinkedHashMap or heard of it.

---

<!-- meta group:oop complexity:2 -->
**Q3. How do you create a truly immutable class in Java? Walk me through all the rules.**

**Model Answer:** To create a truly immutable class, make the class final so it cannot be subclassed, make all fields private and final, initialize them only in the constructor, and provide no setters. If a field refers to a mutable object such as a Date, List, or array, you must do defensive copying both when accepting it in the constructor and when returning it from getters. Immutability matters because it simplifies reasoning, avoids accidental shared-state bugs, and makes objects inherently thread-safe as long as their construction is safe.

**Follow-up 1:** If your immutable class has a List<String> field, how should the constructor and getter handle it?
**Follow-up 2:** Why does making the class final matter for immutability?

**✅ Strong signals:**
- Mentions defensive copying as the most important rule for mutable fields.
- Explains the difference between a final reference and an immutable object.
- Knows records can help but do not automatically protect mutable components.

**⚠️ Weak signals:**
- Thinks final fields alone are enough.
- Returns internal mutable collections directly from getters.
- Cannot explain how subclassing can break immutability.

---

<!-- meta group:collections complexity:2 -->
**Q4. What is the difference between Comparable and Comparator? When would you use each?**

**Model Answer:** Comparable defines a type's natural ordering by having the class itself implement compareTo. Comparator defines an external ordering strategy and is useful when you need multiple sort orders or cannot modify the target class. Use Comparable when there is one obvious default sort order, such as String or LocalDate. Use Comparator when you want to sort Person by last name, salary, or age depending on context. In modern Java, Comparator.comparing and thenComparing make it easy to compose complex sorting logic.

**Follow-up 1:** What do negative, zero, and positive return values mean in compareTo?
**Follow-up 2:** How would you sort a list of Person objects by last name and then first name in Java 8+?

**✅ Strong signals:**
- Clearly distinguishes natural ordering from external ordering.
- Can write a lambda-based Comparator without hesitation.
- Mentions TreeSet and TreeMap as common consumers of these contracts.

**⚠️ Weak signals:**
- Treats Comparable and Comparator as interchangeable with no nuance.
- Cannot explain the compareTo contract.
- Has only used Collections.sort mechanically without understanding why it works.

---

<!-- meta group:generics complexity:3 -->
**Q5. Explain the difference between `<? super E>` and `<? extends E>` in Java generics. When would you use each?**

**Model Answer:** `<? extends E>` means the collection produces values of type E or its subtypes, so it is safe to read E values from it, but not safe to add arbitrary E instances to it because the exact subtype is unknown. `<? super E>` means the collection can consume E values because it is typed as E or one of its supertypes, but reading from it only guarantees Object. The usual mnemonic is PECS: Producer Extends, Consumer Super. This shows up in APIs like Collections.copy, where the source produces values and the destination consumes them.

**Follow-up 1:** Can you write a method signature that copies all elements from one list into another using PECS?
**Follow-up 2:** Why can't you safely call add on a List<? extends Number>?

**✅ Strong signals:**
- Uses the PECS rule correctly and explains why it works.
- Gives a practical API example rather than only a textbook definition.
- Explains compiler restrictions in terms of type safety, not memorization.

**⚠️ Weak signals:**
- Mixes up extends and super.
- Says "the compiler just doesn't allow it" without deeper reasoning.
- Thinks List<Object> and List<?> are equivalent.

---

<!-- meta group:functional complexity:3 -->
**Q6. Explain how `collect`, `map`, `filter`, and `reduce` work in Java Streams. What is the difference between intermediate and terminal operations?**

**Model Answer:** In a stream pipeline, intermediate operations like map and filter transform the stream description and are lazy, meaning they do not execute until a terminal operation is called. map transforms each element one-to-one, filter keeps only matching elements, reduce combines all elements into one value, and collect accumulates elements into a result container such as a List, Map, or grouped structure. Terminal operations such as collect, reduce, count, and forEach trigger the actual traversal. This design enables composition and optimizations such as short-circuiting.

**Follow-up 1:** What is the difference between map and flatMap?
**Follow-up 2:** When would you use reduce instead of collect?

**✅ Strong signals:**
- Knows that map and filter are lazy intermediate operations.
- Can explain flatMap using a nested collection example.
- Mentions common collectors like groupingBy, joining, and counting.

**⚠️ Weak signals:**
- Thinks map or filter executes immediately.
- Cannot distinguish reduce from collect.
- Has never built a non-trivial stream pipeline.

---

<!-- meta group:concurrency complexity:3 -->
**Q7. What is the difference between synchronized and ReentrantLock? When would you use one over the other?**

**Model Answer:** synchronized is the built-in Java monitor mechanism. It is simple to use and automatically releases the lock when execution exits the synchronized block or method, even if an exception occurs. ReentrantLock is an explicit lock implementation from java.util.concurrent that requires manual unlock in a finally block, but it offers extra features such as tryLock, lockInterruptibly, fairness policies, and multiple Condition variables. Use synchronized for straightforward mutual exclusion. Use ReentrantLock when you need timed lock acquisition, interruptible waits, or more advanced coordination patterns.

**Follow-up 1:** What is a Condition and when would you use it?
**Follow-up 2:** What happens if you forget to unlock a ReentrantLock?

**✅ Strong signals:**
- Mentions try-finally as mandatory with ReentrantLock.
- Knows tryLock can help avoid deadlock-prone blocking behavior.
- Understands Condition as a more flexible alternative to wait/notify.

**⚠️ Weak signals:**
- Always uses synchronized because it is the only thing they know.
- Has never used or seen the ReentrantLock API.
- Does not realize forgetting unlock can block other threads indefinitely.

---

<!-- meta group:functional complexity:3 -->
**Q8. What is a Stream pipeline in Java 8+? Explain lazy evaluation.**

**Model Answer:** A stream pipeline consists of a source, zero or more intermediate operations, and one terminal operation. Intermediate operations like filter, map, and sorted are lazy: they describe work but do not run immediately. The stream is only traversed when a terminal operation such as collect, count, or findFirst is called. Lazy evaluation matters because it allows short-circuit behavior and avoids unnecessary work. For example, if you filter a stream and call findFirst, processing stops at the first matching element rather than scanning the entire collection.

**Follow-up 1:** What is the difference between map and flatMap in a stream pipeline?
**Follow-up 2:** What are the performance considerations for parallel streams?

**✅ Strong signals:**
- Explains that streams are single-use and cannot be reused after a terminal operation.
- Understands that lazy evaluation enables short-circuiting and better composition.
- Treats parallel streams as situational, not a universal performance boost.

**⚠️ Weak signals:**
- Thinks every intermediate operation runs immediately.
- Recommends parallelStream for all workloads.
- Cannot explain when a stream pipeline actually starts executing.

---

<!-- meta group:jvm complexity:3 -->
**Q9. What is the String pool in Java? What does `intern()` do and when is it useful?**

**Model Answer:** The String pool is a JVM-managed area that stores canonical string instances for literals and interned strings so identical values can share the same object. String literals such as "hello" are typically pooled automatically, while `new String("hello")` creates a distinct object. Calling intern returns the canonical pooled reference for that value and can reduce duplicate string storage in some high-repetition workloads. It is useful only in specific memory-sensitive scenarios; overusing it can increase pressure on the JVM's internal string storage and make memory behavior worse rather than better.

**Follow-up 1:** What does `"hello" == "hello"` return, and why? What about `new String("hello") == new String("hello")`?
**Follow-up 2:** What are the risks of overusing `intern()`?

**✅ Strong signals:**
- Distinguishes pooled literals from objects created with new String.
- Knows that equals compares content while == compares references.
- Treats intern as a niche optimization, not a default practice.

**⚠️ Weak signals:**
- Thinks == always compares string content.
- Cannot explain what intern actually changes.
- Recommends interning all strings in an application.

---

<!-- meta group:jvm complexity:4 -->
**Q10. How does the Java Garbage Collector work? What are the main GC algorithms?**

**Model Answer:** Java GC is based on the idea that most objects die young, so the heap is usually divided into generations. Short-lived objects are allocated in the young generation, where minor GCs are relatively frequent and cheap. Objects that survive enough collections are promoted to the old generation, where major or mixed collections are more expensive. Common collectors include Serial, Parallel, G1, ZGC, and Shenandoah. G1 is the general-purpose default for many workloads, while ZGC and Shenandoah target low-latency use cases with very short pauses. In production, tuning heap sizing and allocation patterns usually matters more than switching collectors blindly.

**Follow-up 1:** What is a stop-the-world pause and why is it a problem for latency-sensitive systems?
**Follow-up 2:** How would you diagnose a GC issue in production?

**✅ Strong signals:**
- Explains the generational hypothesis clearly.
- Knows G1 as the default practical recommendation for many apps.
- Mentions GC logs, heap dumps, or observability tooling for diagnosis.

**⚠️ Weak signals:**
- Cannot explain young vs old generation at all.
- Thinks changing collectors is always the first thing to tune.
- Has no idea how to investigate GC-related production issues.

---

### 2.2 Frameworks & Spring
**[Mandatory | Expected: Average (4/6) | 8 min]**

---

<!-- meta group:di complexity:2 -->
**Q1. What is dependency injection, and why is constructor injection usually preferred over field injection in Spring?**

**Model Answer:** Dependency injection means an object receives the collaborators it needs from the framework rather than creating them itself. In Spring, constructor injection is usually preferred because it makes required dependencies explicit, enables immutable fields, works well with unit tests, and prevents partially initialized beans. Field injection is shorter, but it hides dependencies, makes testing harder, and can encourage poor design. Setter injection is useful only for optional dependencies or rare reconfiguration cases.

**Follow-up 1:** When would setter injection still make sense?
**Follow-up 2:** How does constructor injection improve testability?

**✅ Strong signals:**
- Treats constructor injection as the default for required dependencies.
- Connects DI to loose coupling and easier unit testing.
- Understands why hidden field-injected dependencies hurt readability.

**⚠️ Weak signals:**
- Prefers field injection only because it is shorter.
- Cannot explain what DI solves in the first place.
- Has never thought about how injection style affects testing.

---

<!-- meta group:spring-boot complexity:2 -->
**Q2. What is the difference between `@Component`, `@Service`, `@Repository`, and `@Controller`?**

**Model Answer:** All four annotations are specializations of `@Component` and make the class eligible for component scanning. The main difference is intent and framework behavior. `@Service` marks business logic, `@Repository` marks the persistence layer and enables exception translation into Spring's DataAccessException hierarchy, and `@Controller` marks MVC request handlers. `@RestController` is effectively `@Controller` plus `@ResponseBody`. Using the most specific stereotype makes the codebase easier to understand and allows Spring to apply layer-specific behavior where relevant.

**Follow-up 1:** What additional behavior does `@Repository` provide beyond `@Component`?
**Follow-up 2:** What is the difference between `@Controller` and `@RestController`?

**✅ Strong signals:**
- Knows exception translation is the important functional difference for `@Repository`.
- Understands these are all still component-scan candidates.
- Uses the annotations to communicate architectural intent, not just to satisfy Spring.

**⚠️ Weak signals:**
- Says they are all identical in every way.
- Has never heard of exception translation.
- Cannot explain `@RestController`.

---

<!-- meta group:di complexity:2 -->
**Q3. Describe the lifecycle of a Spring bean. What hooks are available to run code at initialization and destruction?**

**Model Answer:** A typical singleton bean is instantiated, dependencies are injected, bean post-processors run, initialization callbacks are invoked, and then the bean becomes ready for use. At shutdown, destruction callbacks are triggered for eligible bean scopes such as singleton. Common hooks include `@PostConstruct`, `InitializingBean.afterPropertiesSet`, custom `initMethod`, `@PreDestroy`, `DisposableBean.destroy`, and custom `destroyMethod`. BeanPostProcessor works at the container level and can modify many beans, while `@PostConstruct` applies to one bean instance.

**Follow-up 1:** What is the difference between `@PostConstruct` and constructor-based initialization?
**Follow-up 2:** Why is `BeanPostProcessor` more powerful than `@PostConstruct`?

**✅ Strong signals:**
- Knows the lifecycle order at a useful high level.
- Can name multiple initialization and destruction hooks.
- Understands that bean post-processors operate across the container.

**⚠️ Weak signals:**
- Only knows `@PostConstruct` and nothing else.
- Cannot explain why DI-dependent initialization should not live in a bare constructor.
- Confuses bean-level callbacks with container-level extension points.

---

<!-- meta group:data complexity:3 -->
**Q4. Explain `@Transactional` — what does it do, what are propagation levels, and what isolation levels do you know?**

**Model Answer:** `@Transactional` tells Spring to wrap a method in a transaction boundary, usually through a proxy. Propagation controls how a method behaves when another transaction already exists. For example, REQUIRED joins the existing transaction or creates a new one, while REQUIRES_NEW suspends the current one and starts a separate transaction. Isolation controls visibility between concurrent transactions and affects problems like dirty reads, non-repeatable reads, and phantom reads. A crucial pitfall is self-invocation: calling a transactional method from another method in the same class bypasses the proxy and can prevent the annotation from taking effect.

**Follow-up 1:** Why does self-invocation break `@Transactional` in proxy-based Spring setups?
**Follow-up 2:** What does Spring roll back on by default, and how can you change it?

**✅ Strong signals:**
- Knows at least REQUIRED and REQUIRES_NEW with real use cases.
- Understands the proxy mechanism and self-invocation trap.
- Can connect isolation levels to real concurrency anomalies.

**⚠️ Weak signals:**
- Uses `@Transactional` everywhere without understanding its scope.
- Thinks it works on private methods automatically.
- Cannot explain propagation or rollback behavior.

---

<!-- meta group:spring-boot complexity:3 -->
**Q5. How does Spring Boot autoconfiguration work?**

**Model Answer:** Spring Boot autoconfiguration looks for configuration classes published by Boot and starters, then activates them conditionally based on the classpath, environment properties, and existing beans. Those configuration classes use annotations such as `@ConditionalOnClass`, `@ConditionalOnMissingBean`, and `@ConditionalOnProperty` to decide whether to create beans. This is why adding a starter dependency can automatically create infrastructure like a DataSource, Jackson ObjectMapper, or MVC configuration. The key idea is convention over configuration with the ability to override Boot's defaults by defining your own beans or excluding a specific autoconfiguration.

**Follow-up 1:** How do you disable a specific autoconfiguration class?
**Follow-up 2:** What does `@ConditionalOnMissingBean` protect you from?

**✅ Strong signals:**
- Can name at least a couple of `@ConditionalOn...` annotations.
- Understands that autoconfiguration is conditional, not "magic."
- Knows how user-defined beans override defaults.

**⚠️ Weak signals:**
- Cannot explain any mechanism behind autoconfiguration.
- Confuses autoconfiguration with component scanning.
- Does not know how to disable or replace Boot defaults.

---

<!-- meta group:data complexity:3 -->
**Q6. What is the N+1 query problem in JPA and how do you fix it?**

**Model Answer:** The N+1 problem happens when you load a collection of parent entities and then trigger one additional query per parent to load related data. For example, loading 100 orders and then accessing `order.getItems()` in a loop can generate 101 queries total. Common fixes include JPQL `JOIN FETCH`, `@EntityGraph`, batch fetching, and DTO projections when you only need selected fields. The best default is usually `FetchType.LAZY` with explicit fetch strategies for the use case you are handling, rather than switching everything to EAGER.

**Follow-up 1:** How would you detect an N+1 issue in a test or local environment?
**Follow-up 2:** What is the difference between `JOIN FETCH` and `@EntityGraph`?

**✅ Strong signals:**
- Knows multiple mitigation strategies, not just one.
- Understands why global EAGER fetching is usually a bad idea.
- Mentions SQL logging, datasource-proxy, or query counting in tests.

**⚠️ Weak signals:**
- Solves everything by changing associations to EAGER.
- Has never looked at actual SQL generated by Hibernate.
- Cannot explain why N+1 hurts performance.

---

<!-- meta group:security complexity:3 -->
**Q7. How does Spring Security authentication work at a high level?**

**Model Answer:** Spring Security processes requests through a filter chain. For username-password login, a filter extracts credentials and hands them to an AuthenticationManager, which delegates to one or more AuthenticationProvider implementations. A provider may load the user through UserDetailsService, compare the password using a PasswordEncoder, and on success create an Authentication object. That object is stored in the SecurityContext for the rest of the request. Authentication answers "who are you," while authorization answers "what are you allowed to do" using roles, authorities, or method security rules.

**Follow-up 1:** What is the SecurityContext and where is it stored during a request?
**Follow-up 2:** What is the difference between authentication and authorization?

**✅ Strong signals:**
- Can describe the filter chain at a useful high level.
- Knows the roles of AuthenticationManager, AuthenticationProvider, and UserDetailsService.
- Distinguishes authentication from authorization clearly.

**⚠️ Weak signals:**
- Treats Spring Security as a black box with no flow understanding.
- Conflates authentication and authorization.
- Cannot explain where authenticated user information lives during a request.

---

<!-- meta group:rest complexity:3 -->
**Q8. How do you handle exceptions globally in a Spring Boot REST API?**

**Model Answer:** The usual approach is `@ControllerAdvice` or `@RestControllerAdvice` with `@ExceptionHandler` methods that convert exceptions into consistent HTTP responses. This avoids repeating try-catch blocks in every controller and lets you centralize logging, error mapping, and validation handling. A good error response contains structured fields such as timestamp, status, message, and path. Validation exceptions like MethodArgumentNotValidException should return field-level details, while unexpected server errors should be logged but should not leak stack traces to clients.

**Follow-up 1:** What is the difference between `@ControllerAdvice` and `@RestControllerAdvice`?
**Follow-up 2:** How do you return detailed validation errors for `@Valid` request bodies?

**✅ Strong signals:**
- Uses centralized exception handling instead of repeating logic in controllers.
- Knows how to extract field errors from validation exceptions.
- Avoids exposing stack traces or internal implementation details to clients.

**⚠️ Weak signals:**
- Handles every exception separately inside controller methods.
- Returns raw exception messages or stack traces to API consumers.
- Has no consistent error response structure.

---

### 2.3 Data Storages
**[Mandatory | Expected: Average (4/6) | 8 min]**

---

<!-- meta group:relational complexity:2 -->
**Q1. What are SQL indexes and how do they improve query performance?**

**Model Answer:** An index is a data structure, usually a B-tree, that helps the database locate matching rows efficiently instead of scanning the whole table. Indexes can drastically speed up reads for columns used in WHERE clauses, JOINs, ORDER BY, and sometimes GROUP BY operations. They also support uniqueness constraints when defined as unique indexes. The trade-off is that writes become slower because INSERT, UPDATE, and DELETE operations must also maintain the index. Good indexing comes from real query patterns and execution-plan analysis, not from indexing every column by default.

**Follow-up 1:** What is the leftmost prefix rule for a composite index?
**Follow-up 2:** What is the difference between clustered and non-clustered indexes?

**✅ Strong signals:**
- Mentions EXPLAIN or EXPLAIN ANALYZE as part of the workflow.
- Understands that composite index column order matters.
- Knows indexes speed reads but add storage and write overhead.

**⚠️ Weak signals:**
- Wants to add indexes everywhere with no measurement.
- Cannot explain why index maintenance slows writes.
- Has never looked at a query plan.

---

<!-- meta group:transactions complexity:2 -->
**Q2. Explain ACID properties. Give a real-world example for each.**

**Model Answer:** Atomicity means a transaction succeeds completely or rolls back completely; a money transfer should not debit one account without crediting the other. Consistency means the database moves from one valid state to another, respecting constraints such as foreign keys and unique rules. Isolation means concurrent transactions should not interfere in ways that violate correctness, such as two buyers successfully reserving the same final item. Durability means once a transaction commits, the data should survive crashes or restarts. ACID is especially important in systems where correctness matters more than raw write throughput.

**Follow-up 1:** Which ACID property is most often weakened in distributed NoSQL systems, and why?
**Follow-up 2:** What is the difference between ACID and BASE?

**✅ Strong signals:**
- Gives concrete examples instead of just definitions.
- Connects isolation to real concurrency problems.
- Understands why some distributed systems relax strict consistency for availability or scale.

**⚠️ Weak signals:**
- Can only recite the acronym.
- Cannot give any practical example.
- Thinks ACID guarantees come for free with no performance trade-offs.

---

<!-- meta group:relational complexity:2 -->
**Q3. Explain the difference between INNER JOIN, LEFT JOIN, RIGHT JOIN, and FULL OUTER JOIN.**

**Model Answer:** INNER JOIN returns only rows that have matching keys on both sides. LEFT JOIN returns every row from the left table and matching rows from the right table, filling unmatched right-side columns with NULL. RIGHT JOIN does the mirror image for the right table. FULL OUTER JOIN returns all rows from both sides, using NULLs where no match exists. In practice, INNER JOIN and LEFT JOIN are the most common, while RIGHT JOIN is often rewritten as LEFT JOIN for readability and FULL OUTER JOIN is not supported natively by every database.

**Follow-up 1:** How would you find all customers who have never placed an order using a LEFT JOIN?
**Follow-up 2:** What is a CROSS JOIN and when is it useful?

**✅ Strong signals:**
- Can explain JOIN results with a concrete example, not just memorized terms.
- Knows how NULLs appear in outer join results.
- Can use LEFT JOIN plus `WHERE right_table.id IS NULL` for anti-join style queries.

**⚠️ Weak signals:**
- Confuses INNER JOIN with LEFT JOIN.
- Cannot explain what NULL means in a join result.
- Has only ever used INNER JOINs mechanically.

---

<!-- meta group:relational complexity:3 -->
**Q4. What is normalization, and when would you intentionally denormalize a relational schema?**

**Model Answer:** Normalization is the process of structuring relational data to reduce redundancy and update anomalies, usually by splitting data into related tables with clear keys and relationships. For example, instead of duplicating customer address data in every order row, you store customer and order information separately. Denormalization is sometimes intentional when read performance or query simplicity matters more than perfect normalization, such as precomputed reporting tables, search indexes, or read-heavy analytics views. The trade-off is duplicated data and more complex write paths to keep those copies consistent.

**Follow-up 1:** What kinds of anomalies does normalization help prevent?
**Follow-up 2:** What risks do you introduce when you denormalize?

**✅ Strong signals:**
- Understands the goal of reducing redundancy and update anomalies.
- Can name a realistic case where denormalization improves read performance.
- Talks about consistency costs, not just speed benefits.

**⚠️ Weak signals:**
- Thinks more tables always means better design.
- Cannot explain why duplication is a problem.
- Recommends denormalization everywhere for "performance" without context.

---

<!-- meta group:transactions complexity:3 -->
**Q5. What are database transaction isolation levels? What problems do they prevent?**

**Model Answer:** Isolation levels determine how visible one transaction's changes are to others while both are in progress. The classic anomalies are dirty reads, non-repeatable reads, and phantom reads. READ UNCOMMITTED is the weakest and may allow dirty reads, READ COMMITTED prevents dirty reads, REPEATABLE READ also prevents non-repeatable reads, and SERIALIZABLE is the strictest, preventing the common anomalies at the cost of reduced concurrency. The right level depends on the use case: stronger isolation improves correctness guarantees but can reduce throughput and increase locking or retries.

**Follow-up 1:** What is the default isolation level in PostgreSQL?
**Follow-up 2:** When would you use optimistic locking instead of a stricter isolation level?

**✅ Strong signals:**
- Can name the three classic anomalies and map them to isolation levels.
- Knows stronger isolation comes with concurrency costs.
- Understands optimistic locking as an alternative in lower-contention systems.

**⚠️ Weak signals:**
- Cannot name any isolation level beyond SERIALIZABLE.
- Thinks the strongest isolation level is always the right choice.
- Has no idea what concurrency problem each level addresses.

---

<!-- meta group:relational complexity:3 -->
**Q6. What is the N+1 problem in ORM? How do you detect and solve it?**

**Model Answer:** The N+1 problem occurs when loading a set of entities triggers one extra query per entity to load related data, causing a query explosion. A common example is loading a page of orders and then lazily loading customer or line-item data in a loop. You can detect it by enabling SQL logging, using Hibernate statistics, or counting queries in tests with tooling such as p6spy or datasource-proxy. Solutions include explicit fetch joins, entity graphs, batch fetching, and DTO projections when you do not need full entities.

**Follow-up 1:** Why is `FetchType.LAZY` still usually the better default?
**Follow-up 2:** What is the difference between `JOIN FETCH` and `@EntityGraph`?

**✅ Strong signals:**
- Gives a concrete example of how N+1 shows up in application code.
- Prefers explicit fetch strategies over globally eager loading.
- Has actually used SQL logs or query counters to detect the issue.

**⚠️ Weak signals:**
- Thinks making everything EAGER solves ORM performance.
- Cannot explain why many small queries are harmful.
- Has never checked generated SQL from an ORM.

---

<!-- meta group:nosql complexity:3 -->
**Q7. When would you use Redis? What are its key data structures?**

**Model Answer:** Redis is commonly used for caching, session storage, rate limiting, distributed locks, leaderboards, and lightweight messaging patterns. It is an in-memory data store, so it is very fast but constrained by available RAM and by the durability strategy you choose. Core data structures include strings, hashes, lists, sets, and sorted sets. Strings are great for cached blobs and counters, hashes for object-like field maps, lists for queue-style patterns, sets for unique membership, and sorted sets for rankings or score-based ordering.

**Follow-up 1:** How would you implement a fixed-window rate limiter with Redis?
**Follow-up 2:** What is the difference between Redis RDB snapshots and AOF persistence?

**✅ Strong signals:**
- Knows more than one Redis use case besides "cache."
- Can match data structures to practical problems.
- Understands the durability trade-offs of in-memory systems.

**⚠️ Weak signals:**
- Only knows Redis as a vague buzzword.
- Cannot name any Redis data structure beyond key-value.
- Treats Redis like a full replacement for every primary database.

---

<!-- meta group:caching complexity:3 -->
**Q8. What caching strategies exist? Explain cache-aside, write-through, and write-behind.**

**Model Answer:** Cache-aside means the application reads from cache first and, on a miss, loads from the database and then populates the cache. It is the most common approach because it is simple and works well for read-heavy systems. Write-through updates the cache and backing store synchronously, which keeps cache and database aligned but adds write latency. Write-behind updates the cache first and writes to the database asynchronously, which makes writes fast but risks data loss or inconsistency if the async write fails. Other important concepts include TTL-based invalidation, explicit eviction, and cache stampede prevention.

**Follow-up 1:** What is cache stampede and how do you prevent it?
**Follow-up 2:** When is write-behind caching risky?

**✅ Strong signals:**
- Can compare consistency, latency, and failure-mode trade-offs across strategies.
- Mentions TTL, explicit eviction, or event-driven invalidation.
- Understands cache stampede as a real production problem.

**⚠️ Weak signals:**
- Only knows one caching pattern.
- Cannot explain why write-behind may lose data.
- Never thinks about invalidation strategy.

---

### 2.4 Software Architecture & Design
**[Mandatory | Expected: Average (4/6) | 7 min]**

---

<!-- meta group:principles complexity:2 -->
**Q1. What are the SOLID principles? Give an example of each.**

**Model Answer:** SOLID stands for Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion. SRP means a class should have one reason to change, such as separating user registration from email sending. OCP means behavior should be extended via new implementations rather than changing stable code, such as adding a new payment strategy class. LSP means subclasses must honor the expectations of the base type. ISP says prefer small focused interfaces over large "god interfaces," and DIP says depend on abstractions instead of concrete implementations. SOLID is a useful guide, but applying it mechanically can overcomplicate simple code.

**Follow-up 1:** Give an example of the Open/Closed Principle in a Spring application.
**Follow-up 2:** Why does a Liskov Substitution Principle violation matter in practice?

**✅ Strong signals:**
- Gives concrete examples rather than just expanding the acronym.
- Understands that SOLID improves maintainability and testability.
- Knows that over-engineering in the name of SOLID is also a risk.

**⚠️ Weak signals:**
- Can recite the letters but not explain them.
- Has never seen a practical example of LSP or DIP.
- Treats SOLID as dogma instead of guidance.

---

<!-- meta group:patterns complexity:3 -->
**Q2. What is the difference between a design pattern and an architectural pattern? Give examples.**

**Model Answer:** A design pattern is a reusable solution to a recurring code-level design problem inside a component or module. Examples include Strategy, Factory, Builder, and Observer. An architectural pattern is a higher-level way of organizing whole applications or major subsystems, such as layered architecture, MVC, event-driven systems, or microservices. Design patterns help shape classes and collaborations inside a system; architectural patterns shape the system's overall structure and communication model.

**Follow-up 1:** Explain the Strategy pattern with a practical Java example.
**Follow-up 2:** What is the difference between Factory Method and Abstract Factory?

**✅ Strong signals:**
- Clearly separates code-level concerns from system-level structure.
- Uses examples from real applications or frameworks.
- Can explain why a pattern is useful, not just name it.

**⚠️ Weak signals:**
- Confuses design and architectural patterns.
- Cannot give examples of either category.
- Thinks patterns are only academic interview material.

---

<!-- meta group:patterns complexity:3 -->
**Q3. Describe the Observer, Strategy, and Factory patterns. When would you use each?**

**Model Answer:** Observer is for one-to-many notification when one object changes state and interested listeners should react, such as UI events or domain events. Strategy encapsulates interchangeable algorithms behind a common interface, which is useful when business rules vary by context, such as pricing or discount calculation. Factory centralizes object creation so callers do not need to know concrete implementation details, which is helpful when creation depends on configuration or runtime state. These patterns are useful because they reduce coupling and make extension easier, but they should only be introduced when they simplify a real problem.

**Follow-up 1:** How is Strategy better than a long if-else chain?
**Follow-up 2:** Can you give a Spring example of Observer or Factory in practice?

**✅ Strong signals:**
- Explains the intent and use case for each pattern.
- Gives framework or production examples instead of textbook-only answers.
- Knows when a pattern adds value and when it would be overkill.

**⚠️ Weak signals:**
- Can name the patterns but cannot explain when to use them.
- Believes patterns should be applied preemptively everywhere.
- Confuses Factory Method with any constructor wrapper.

---

<!-- meta group:patterns complexity:3 -->
**Q4. Explain the MVC pattern. How does it map to a typical Spring MVC application?**

**Model Answer:** MVC separates concerns into Model, View, and Controller. The controller accepts requests and coordinates work, the model represents application data and business logic, and the view renders the response. In Spring MVC, controllers are classes annotated with `@Controller` or `@RestController`, business logic typically lives in services, persistence lives in repositories, and the DispatcherServlet acts as the front controller routing requests through the framework. In a REST API, the "view" is often the serialized JSON response rather than an HTML template.

**Follow-up 1:** What is the role of `DispatcherServlet` in Spring MVC?
**Follow-up 2:** How does `@RestController` change the response flow compared with `@Controller`?

**✅ Strong signals:**
- Maps the abstract MVC pattern to concrete Spring concepts.
- Knows the DispatcherServlet is the front controller.
- Understands that MVC still applies in JSON APIs, not only server-rendered pages.

**⚠️ Weak signals:**
- Thinks MVC only matters for HTML applications.
- Cannot explain what `@RestController` does.
- Has used Spring MVC without understanding the request flow.

---

<!-- meta group:distributed complexity:3 -->
**Q5. When would you choose microservices over a monolith? What trade-offs do you accept?**

**Model Answer:** A monolith is usually the better default for small teams and early-stage systems because it is simpler to develop, test, deploy, and observe. Microservices become attractive when independent scaling, team ownership boundaries, deployment independence, or very different runtime characteristics justify the added complexity. The trade-offs include network failures, higher operational overhead, distributed tracing needs, eventual consistency, more complicated testing, and more complex deployment automation. A modular monolith is often a strong intermediate step before splitting into separate services.

**Follow-up 1:** What is a distributed monolith anti-pattern?
**Follow-up 2:** What are the trade-offs of synchronous vs asynchronous service communication?

**✅ Strong signals:**
- Does not treat microservices as automatically superior.
- Talks honestly about operational and testing costs.
- Mentions modular monolith as a valid alternative.

**⚠️ Weak signals:**
- Thinks microservices are just "what modern systems use."
- Cannot name any distributed-systems trade-off.
- Has no idea what makes a monolith acceptable or even preferable.

---

<!-- meta group:distributed complexity:3 -->
**Q6. What is eventual consistency? When is it acceptable vs when do you need strong consistency?**

**Model Answer:** Eventual consistency means a distributed system may temporarily return stale data, but if updates stop, all replicas or downstream systems will converge to the same state over time. It is acceptable for use cases like search indexing, analytics dashboards, recommendation systems, or approximate counters where short-lived staleness is tolerable. Strong consistency is necessary when stale reads create serious business risk, such as payments, inventory reservations, or certain identity and permission checks. Choosing between them is a business and system-design decision, not just a technical preference.

**Follow-up 1:** How does CAP theorem relate to eventual consistency in distributed systems?
**Follow-up 2:** What is a practical example where eventual consistency would be dangerous?

**✅ Strong signals:**
- Gives concrete examples of acceptable and unacceptable staleness.
- Understands that strong consistency usually costs latency or availability in distributed systems.
- Can explain eventual consistency without hand-waving.

**⚠️ Weak signals:**
- Uses the term without being able to define it.
- Thinks eventual consistency means "data is usually correct."
- Cannot name a domain where consistency really matters.

---

<!-- meta group:api-design-concepts complexity:3 -->
**Q7. What is the difference between REST and SOAP? Why did REST become dominant?**

**Model Answer:** SOAP is a protocol with XML envelopes, strict contracts through WSDL, and a family of standards for security, transactions, and reliable messaging. REST is an architectural style that uses HTTP semantics naturally, usually with JSON representations, and emphasizes stateless resource-oriented interactions. REST became dominant because it is simpler to implement, easier to consume from browsers and mobile clients, and works naturally with standard web infrastructure such as caches and gateways. SOAP still appears in enterprise integrations where formal contracts and WS-* standards matter.

**Follow-up 1:** What does stateless mean in REST?
**Follow-up 2:** What is HATEOAS and when is it useful?

**✅ Strong signals:**
- Knows SOAP is more than just "XML instead of JSON."
- Explains why REST fits web and mobile development better.
- Understands that SOAP still has valid enterprise use cases.

**⚠️ Weak signals:**
- Says REST is always better with no context.
- Thinks REST and SOAP only differ by data format.
- Cannot explain statelessness.

---

<!-- meta group:api-design-concepts complexity:3 -->
**Q8. How do you design error handling and contracts so that an API is easy for clients to consume?**

**Model Answer:** A client-friendly API uses consistent resource naming, predictable status codes, and a structured error payload with stable fields such as code, message, and relevant details. Validation errors should be explicit and field-level where possible so clients can correct input without guessing. Breaking changes should be avoided or versioned carefully, and responses should document optional versus required fields clearly. Good API contracts reduce accidental client breakage and make debugging integrations much faster.

**Follow-up 1:** What fields would you include in a standard API error response?
**Follow-up 2:** Why is consistency across endpoints more important than clever endpoint-specific behavior?

**✅ Strong signals:**
- Thinks about client experience, not just server implementation.
- Emphasizes consistency in error shape and status-code usage.
- Understands that contract stability matters for consumers.

**⚠️ Weak signals:**
- Returns ad hoc error responses with different shapes everywhere.
- Focuses only on the happy path.
- Has no opinion on API usability from the client perspective.

---

### 2.5 Testing
**[Mandatory | Expected: Average (4/6) | 7 min]**

---

<!-- meta group:integration complexity:2 -->
**Q1. What is the difference between a unit test and an integration test? When do you use each?**

**Model Answer:** A unit test exercises one unit of behavior in isolation and usually replaces collaborators with mocks or stubs. It should be fast, deterministic, and focused on business logic. An integration test verifies that multiple components work together correctly, such as the application with a real database, HTTP layer, or Spring context. Both are valuable, but they serve different purposes: unit tests give fast feedback on logic, while integration tests verify wiring, configuration, and infrastructure behavior that mocks cannot prove.

**Follow-up 1:** What are Spring test slices and why are they useful?
**Follow-up 2:** What is the difference between `@MockBean` and `@Mock`?

**✅ Strong signals:**
- Distinguishes isolation, scope, and speed clearly.
- Knows that integration tests catch problems mocks cannot.
- Can name slice annotations such as `@WebMvcTest` or `@DataJpaTest`.

**⚠️ Weak signals:**
- Starts a full Spring context for every test by default.
- Thinks integration tests are just slower unit tests.
- Cannot explain where mocks fit into testing strategy.

---

<!-- meta group:unit complexity:2 -->
**Q2. What is the difference between mocking and stubbing?**

**Model Answer:** Stubbing means predefining how a collaborator behaves so the system under test receives controlled inputs, such as returning a known user when a repository method is called. Mocking usually refers to verifying interactions, such as checking that a notification service was called with expected arguments. In practice, Mockito supports both behaviors in one API: `when(...).thenReturn(...)` is stubbing, while `verify(...)` is interaction verification. Good tests use stubs for inputs and use interaction verification sparingly, mainly for side-effecting commands.

**Follow-up 1:** When would you use a spy instead of a mock?
**Follow-up 2:** What is the risk of over-mocking a test suite?

**✅ Strong signals:**
- Understands the difference between controlling behavior and verifying interactions.
- Mentions that over-mocking leads to brittle tests.
- Knows spies wrap real objects and should be used carefully.

**⚠️ Weak signals:**
- Uses the terms mock and stub interchangeably with no distinction.
- Verifies every internal call in every test.
- Has never considered when interaction testing is actually needed.

---

<!-- meta group:unit complexity:2 -->
**Q3. How would you write a unit test for a method that applies business logic? Walk me through your approach.**

**Model Answer:** Start by identifying inputs, outputs, branches, and edge cases. Arrange the test data and stub only the dependencies that provide required inputs. Then call the method under test and assert the observable behavior: returned value, thrown exception, or externally visible side effect. Cover at least the happy path, edge conditions, invalid inputs, and one or two failure paths. The test should describe business behavior rather than duplicate the implementation line by line.

**Follow-up 1:** How do you test that a method throws a specific exception in JUnit 5?
**Follow-up 2:** When should you verify interactions in addition to asserting the result?

**✅ Strong signals:**
- Naturally uses the Arrange-Act-Assert structure.
- Thinks about edge cases and failure paths, not just the happy path.
- Focuses on behavior rather than implementation details.

**⚠️ Weak signals:**
- Writes only one happy-path test.
- Uses fragile assertions that mirror internal implementation.
- Cannot explain how to test exceptions cleanly.

---

<!-- meta group:tools complexity:3 -->
**Q4. Explain `@Mock` and `@InjectMocks` in Mockito. How do they work together?**

**Model Answer:** `@Mock` creates a Mockito mock for a dependency. `@InjectMocks` creates the class under test and tries to inject available mocks into it using constructor, setter, or field injection. This reduces boilerplate when the test is centered on one class and several mocked collaborators. The annotations only work when Mockito is activated, for example with `@ExtendWith(MockitoExtension.class)` in JUnit 5. If injection does not happen as expected, constructors and field names should be checked because Mockito's wiring is best-effort rather than magical.

**Follow-up 1:** What happens if Mockito cannot inject one of the dependencies?
**Follow-up 2:** When would you use `@Spy` instead of `@Mock`?

**✅ Strong signals:**
- Knows the Mockito extension is required for annotation processing.
- Understands constructor injection is preferred and easiest for tests.
- Can explain why silent or partial injection issues happen.

**⚠️ Weak signals:**
- Has used these annotations without understanding what they create.
- Thinks `@MockBean` and `@Mock` are the same tool.
- Cannot explain why a mock might be null in a test.

---

<!-- meta group:integration complexity:3 -->
**Q5. What is Testcontainers and why is it preferred over H2 for integration tests?**

**Model Answer:** Testcontainers is a Java library that starts real Docker containers, such as PostgreSQL, MySQL, Redis, or Kafka, for automated tests. It is often preferred over H2 because H2 is a different database engine with different SQL dialect behavior, locking semantics, types, and edge cases. A test that passes on H2 can still fail in production on PostgreSQL or MySQL. Testcontainers is slower than pure in-memory testing, but it gives much more realistic feedback and catches environment-specific issues earlier.

**Follow-up 1:** How does `@DynamicPropertySource` help wire a Testcontainers database into a Spring test?
**Follow-up 2:** What is the trade-off between Testcontainers and H2 in CI speed?

**✅ Strong signals:**
- Understands why realism matters in integration tests.
- Can name concrete incompatibilities between H2 and production databases.
- Knows how Spring properties are injected dynamically from containers.

**⚠️ Weak signals:**
- Prefers H2 blindly because it is faster.
- Cannot explain what problem Testcontainers solves.
- Has never thought about database-specific behavior in tests.

---

<!-- meta group:design complexity:3 -->
**Q6. What is the test pyramid? How does it guide your testing strategy?**

**Model Answer:** The test pyramid says you should have many fast unit tests at the base, fewer integration tests in the middle, and a small number of end-to-end tests at the top. The idea is to get fast feedback on logic, then validate integration points, then cover only the most valuable user journeys with expensive E2E tests. This keeps CI fast and failures easier to diagnose. When teams invert the pyramid and rely mostly on end-to-end tests, the suite becomes slow, flaky, and expensive to maintain.

**Follow-up 1:** Why are end-to-end tests usually the most expensive to maintain?
**Follow-up 2:** What is the difference between the test pyramid and the testing trophy idea?

**✅ Strong signals:**
- Uses the pyramid as a trade-off tool, not as a rigid dogma.
- Understands why too many E2E tests hurt delivery speed.
- Can explain where integration tests add the most value.

**⚠️ Weak signals:**
- Recommends E2E tests for everything because they test "the whole system."
- Has never heard of the test pyramid.
- Cannot explain why faster tests matter to team productivity.

---

<!-- meta group:design complexity:3 -->
**Q7. What is a flaky test, and how do you diagnose and fix one?**

**Model Answer:** A flaky test passes and fails nondeterministically without a real code change. Common causes include time-based assumptions, shared mutable state, race conditions, network dependencies, random data, or tests that depend on execution order. To diagnose one, reproduce it repeatedly, isolate external dependencies, inspect timing and concurrency, and check for hidden shared state between tests. The fix is to remove nondeterminism: control clocks, isolate state, wait on explicit conditions instead of sleeps, and avoid relying on external systems unless the test is intentionally an integration test.

**Follow-up 1:** Why are flaky tests especially harmful in CI?
**Follow-up 2:** What is better than `Thread.sleep(...)` in asynchronous tests?

**✅ Strong signals:**
- Knows multiple common causes of flakiness.
- Talks about deterministic waiting and state isolation.
- Understands that flaky tests destroy trust in the test suite.

**⚠️ Weak signals:**
- Suggests simply rerunning flaky tests forever.
- Cannot explain why a test might fail intermittently.
- Uses fixed sleeps as the default synchronization strategy.

---

<!-- meta group:tools complexity:3 -->
**Q8. How do you test a Spring Boot REST controller? What are the different options?**

**Model Answer:** For controller-focused tests, `@WebMvcTest` with MockMvc is usually the fastest and most targeted option because it loads only the web layer. For full integration tests, `@SpringBootTest` can load the full application context, optionally with MockMvc or a real HTTP client such as TestRestTemplate or WebTestClient. `@MockBean` is used to replace service-layer collaborators in slice tests. A good controller test strategy covers serialization, validation, status codes, security behavior where relevant, and both success and error responses.

**Follow-up 1:** What is the difference between MockMvc and TestRestTemplate?
**Follow-up 2:** How do you test secured endpoints with `@WebMvcTest`?

**✅ Strong signals:**
- Chooses `@WebMvcTest` for focused controller behavior and full context only when needed.
- Knows MockMvc is in-process and faster than full HTTP tests.
- Includes validation and error-path testing, not just the happy path.

**⚠️ Weak signals:**
- Uses `@SpringBootTest` for every controller test automatically.
- Cannot explain what MockMvc actually does.
- Never tests validation failures or unauthorized responses.

---

### 2.6 API Design
**[Mandatory | Expected: Average (4/6) | 7 min]**

---

<!-- meta group:rest-basics complexity:2 -->
**Q1. What are the key principles of REST? Walk me through statelessness, resource naming, and HTTP method semantics.**

**Model Answer:** REST emphasizes resource-oriented URLs, stateless interactions, standard HTTP semantics, cacheability, and a uniform interface. Statelessness means each request contains all the information needed to process it, so the server does not depend on hidden client session state between requests. Resource naming should use nouns such as `/users/123` rather than verbs like `/getUser`. HTTP method semantics matter because GET is safe and read-only, PUT is typically idempotent for full replacement, PATCH is partial update, POST is usually for creation or actions, and DELETE removes a resource.

**Follow-up 1:** What does idempotent mean, and which HTTP methods are idempotent?
**Follow-up 2:** How would you model an action like sending a password reset email in a REST-style API?

**✅ Strong signals:**
- Uses nouns in resource URLs and can explain why.
- Understands statelessness as an architectural property, not "no database session."
- Connects method semantics to client expectations and retries.

**⚠️ Weak signals:**
- Uses verbs everywhere in URIs.
- Cannot explain statelessness.
- Thinks REST simply means "JSON over HTTP."

---

<!-- meta group:rest-basics complexity:2 -->
**Q2. What is idempotency? Which HTTP methods are idempotent?**

**Model Answer:** An operation is idempotent if performing it multiple times has the same effect as performing it once. GET, HEAD, PUT, and DELETE are considered idempotent in standard HTTP semantics, although DELETE may return different status codes on repeated calls while still leaving the resource in the same end state. POST is generally not idempotent because repeated calls may create duplicate resources or repeat side effects. Idempotency matters because it makes retries safer in the face of timeouts, retries by clients, or network failures.

**Follow-up 1:** How can you make a POST endpoint effectively idempotent for payments or order creation?
**Follow-up 2:** What is the difference between safe and idempotent?

**✅ Strong signals:**
- Knows the standard idempotent methods.
- Understands why idempotency matters for retry logic.
- Mentions idempotency keys for POST-style operations.

**⚠️ Weak signals:**
- Cannot list which methods are idempotent.
- Thinks safe and idempotent mean the same thing.
- Has never considered retries in API design.

---

<!-- meta group:design complexity:3 -->
**Q3. When should you return HTTP 400, 422, or 500? Explain the semantic difference.**

**Model Answer:** HTTP 400 is for malformed or syntactically invalid requests that the server cannot parse or understand properly. HTTP 422 is for requests that are structurally valid but semantically invalid, such as business-rule violations or invalid domain state transitions. HTTP 500 is for unexpected server-side failures the client could not reasonably prevent, such as uncaught exceptions or infrastructure outages. Returning the right status code helps clients react correctly and makes logs, dashboards, and operational analysis more meaningful.

**Follow-up 1:** What is the difference between 401 and 403?
**Follow-up 2:** When should a successful POST return 201 instead of 200?

**✅ Strong signals:**
- Distinguishes syntactic problems from semantic validation failures.
- Knows 500 should not be used for client-caused mistakes.
- Mentions Location headers or created resources for 201 responses.

**⚠️ Weak signals:**
- Uses 400 for every kind of client error with no nuance.
- Confuses authentication and authorization status codes.
- Returns 500 for validation failures.

---

<!-- meta group:design complexity:3 -->
**Q4. How do you design a pagination API for a large dataset? Compare offset vs cursor pagination.**

**Model Answer:** Offset pagination uses parameters like `page` and `size`, which are easy to understand but can become slow on large datasets because the database must scan and discard many rows. It can also become inconsistent when rows are inserted or deleted between requests. Cursor pagination uses an opaque token or last-seen key and is usually implemented as keyset pagination, for example `WHERE id > ? ORDER BY id LIMIT ?`. Cursor pagination scales better and is more stable for live, frequently changing datasets. Offset pagination is still fine for smaller datasets or admin UIs where jumping to an arbitrary page matters more than perfect efficiency.

**Follow-up 1:** What metadata should a paginated response include?
**Follow-up 2:** How would you implement keyset pagination in Spring Data JPA?

**✅ Strong signals:**
- Knows cursor pagination is better for deep scrolling and large tables.
- Understands the performance cost of large OFFSET values.
- Mentions `hasNext`, `nextCursor`, or Slice-style APIs.

**⚠️ Weak signals:**
- Recommends offset pagination for every large feed.
- Cannot explain why deep offsets are expensive.
- Thinks total-count queries are always free.

---

<!-- meta group:patterns complexity:3 -->
**Q5. What is API versioning? Compare URI versioning, header versioning, and content negotiation.**

**Model Answer:** API versioning is the practice of evolving an API without breaking existing clients unexpectedly. URI versioning uses paths such as `/v1/users`, which is explicit and easy to document. Header versioning keeps URLs stable but moves version selection into headers, which is cleaner in theory but often harder to test and observe. Content negotiation uses media types for versioning and is the most REST-pure approach, but it is also the most complex for many teams. In practice, URI versioning is often the most pragmatic choice for public APIs because it is visible and easy to support operationally.

**Follow-up 1:** What is the difference between a breaking and non-breaking API change?
**Follow-up 2:** When should you create a new API version instead of extending the current one?

**✅ Strong signals:**
- Knows versioning is about protecting clients from breaking changes.
- Can explain pros and cons rather than picking a style dogmatically.
- Gives examples of breaking changes like removing or renaming fields.

**⚠️ Weak signals:**
- Has no versioning strategy at all.
- Removes or changes fields without considering existing consumers.
- Cannot distinguish breaking from non-breaking changes.

---

<!-- meta group:patterns complexity:3 -->
**Q6. Compare REST and SOAP. When would you choose one over the other?**

**Model Answer:** REST is an architectural style that uses HTTP semantics naturally and is usually paired with JSON, making it straightforward for browsers, mobile clients, and lightweight services. SOAP is a protocol with a strict XML envelope, WSDL contracts, and a rich standards ecosystem for concerns like security and reliable messaging. REST is usually chosen for modern web APIs and microservices because it is simpler and lighter. SOAP is still relevant in legacy enterprise integration or domains where formal contracts and WS-* standards are required.

**Follow-up 1:** What is the role of WSDL in SOAP?
**Follow-up 2:** How do GraphQL and gRPC compare as other API styles?

**✅ Strong signals:**
- Does not dismiss SOAP without understanding where it is useful.
- Knows WSDL is a machine-readable service contract.
- Can compare REST with at least one other API approach beyond SOAP.

**⚠️ Weak signals:**
- Thinks SOAP is just REST with XML.
- Cannot explain why REST became popular.
- Has no awareness of other API styles.

---

### 2.7 Infrastructure
**[Mandatory | Expected: Entry (3/6) | 5 min]**

---

<!-- meta group:containers complexity:2 -->
**Q1. What is Docker and what problem does it solve for Java applications?**

**Model Answer:** Docker is a container platform that packages an application together with its runtime dependencies into a portable image. For Java applications, it helps eliminate "works on my machine" issues by making local, CI, and production environments more consistent. It also encourages repeatable builds and deployment practices. For production Java images, best practices include using a slim runtime base image, multi-stage builds, non-root users, and careful layer ordering so dependency layers are cached efficiently.

**Follow-up 1:** What is the difference between a Docker image and a running container?
**Follow-up 2:** How do you reduce Java Docker image size?

**✅ Strong signals:**
- Understands Docker as packaging plus runtime isolation, not just a deployment buzzword.
- Mentions multi-stage builds or slim runtime images.
- Knows the value of reproducible environments across dev and CI.

**⚠️ Weak signals:**
- Has only a vague idea that Docker is "like a VM."
- Does not know the difference between image and container.
- Never thinks about image size or runtime hardening.

---

<!-- meta group:containers complexity:2 -->
**Q2. What is the difference between a Docker container and a virtual machine?**

**Model Answer:** A virtual machine emulates full hardware and runs a guest operating system with its own kernel. A container shares the host kernel and isolates processes using OS-level features such as namespaces and cgroups. Because containers do not need a full guest OS, they usually start faster and use fewer resources. The trade-off is that containers have a different isolation model and depend on the host kernel, so they are lighter than VMs but not identical in terms of security and operating-system flexibility.

**Follow-up 1:** Why do containers usually start faster than virtual machines?
**Follow-up 2:** When might a VM still be the better choice?

**✅ Strong signals:**
- Explains shared-kernel vs full-guest-OS clearly.
- Connects the difference to startup time and resource usage.
- Understands that VMs still matter for stronger isolation or different OS needs.

**⚠️ Weak signals:**
- Says containers and VMs are basically the same thing.
- Cannot explain why containers are lighter.
- Thinks Docker can magically run any OS without constraints.

---

<!-- meta group:containers complexity:2 -->
**Q3. What basic Docker commands do you use regularly?**

**Model Answer:** Common commands include `docker build` to create an image, `docker run` to start a container, `docker ps` to inspect running containers, `docker logs` to inspect output, `docker exec` to enter a running container, and `docker stop` or `docker rm` for cleanup. For local multi-service development, Docker Compose or `docker compose` is commonly used to bring up an application together with dependencies like PostgreSQL or Redis. Knowing the basic commands matters because local debugging often starts with checking logs, environment variables, ports, and running containers.

**Follow-up 1:** How do you pass environment variables to a container at runtime?
**Follow-up 2:** What is a Docker volume and why would you use one?

**✅ Strong signals:**
- Uses logs and exec naturally for debugging.
- Knows how to expose ports and pass environment variables.
- Understands volumes for persistent or shared data.

**⚠️ Weak signals:**
- Only knows `docker run` and little else.
- Cannot explain port mapping or volumes.
- Has never used container logs to troubleshoot anything.

---

<!-- meta group:cloud complexity:2 -->
**Q4. What basic cloud concepts do you know? What is a managed service and why would you use the cloud?**

**Model Answer:** Basic cloud concepts include compute, storage, networking, horizontal scaling, and service models such as IaaS, PaaS, and SaaS. A managed service is a capability the cloud provider operates for you, such as a managed relational database, object storage, or message queue. Teams use the cloud because it reduces infrastructure management overhead, supports elastic scaling, and speeds up provisioning. The trade-offs include cost management, observability complexity, and some degree of vendor lock-in.

**Follow-up 1:** What is the difference between horizontal and vertical scaling?
**Follow-up 2:** Can you name a managed service you have used and what problem it solved?

**✅ Strong signals:**
- Can explain IaaS, PaaS, and SaaS with examples.
- Understands the operational value of managed services.
- Mentions vendor lock-in or cost governance as real trade-offs.

**⚠️ Weak signals:**
- Cannot define managed service.
- Thinks cloud just means "someone else's server."
- Has no idea what scaling means in practice.

---

<!-- meta group:observability complexity:3 -->
**Q5. What is distributed tracing? How does it work in a microservices architecture?**

**Model Answer:** Distributed tracing follows a request as it travels across multiple services so you can understand end-to-end latency and failure points. A trace represents the full request journey, and spans represent individual operations within that journey, such as an HTTP call, DB query, or message handler. Trace identifiers are propagated between services, often via headers like `traceparent`, so logs and telemetry from different services can be correlated. In practice, tracing is essential in microservices because a user-visible delay or failure may come from several hops away from the entry service.

**Follow-up 1:** What is the difference between a trace and a span?
**Follow-up 2:** How do you include trace IDs in application logs?

**✅ Strong signals:**
- Can explain trace propagation across services.
- Understands why tracing is different from plain local logging.
- Mentions log correlation or MDC-style integration.

**⚠️ Weak signals:**
- Has heard the term but cannot define trace or span.
- Thinks tracing is just "more logs."
- Has no idea how to connect logs from multiple services.

---

<!-- meta group:cloud complexity:3 -->
**Q6. What is the 12-Factor App methodology? Which factors are most relevant for Java microservices?**

**Model Answer:** The 12-Factor App methodology is a set of guidelines for building cloud-friendly services. For Java microservices, especially relevant factors include storing config in the environment, treating logs as event streams, keeping services stateless, maintaining dev-prod parity, and making processes disposable so they start and stop cleanly. In practice, this means externalized configuration, structured logs to stdout, graceful shutdown, and no reliance on in-memory session state. These practices make services easier to scale, replace, and run consistently across environments.

**Follow-up 1:** How does externalized configuration help prevent configuration drift?
**Follow-up 2:** What does disposability mean, and how would you support graceful shutdown in Spring Boot?

**✅ Strong signals:**
- Can map abstract factors to real Java/Spring practices.
- Understands statelessness and externalized config operationally.
- Connects the methodology to cloud-native deployment behavior.

**⚠️ Weak signals:**
- Treats 12-Factor as a slogan with no practical meaning.
- Hardcodes environment-specific config into the application image.
- Does not think about startup or shutdown behavior at all.

---

### 2.8 Software Dev Processes
**[Mandatory | Expected: Entry (3/6) | 5 min]**

---

<!-- meta group:quality complexity:2 -->
**Q1. Walk me through the SDLC. What stages does a feature typically go through in your current team?**

**Model Answer:** A typical software development life cycle includes requirements discovery, design, implementation, testing, deployment, and ongoing maintenance. In Agile teams these stages still exist, but they happen iteratively and with faster feedback loops. A middle engineer should understand how work moves from idea to production, not just the coding step. Strong answers connect the theory to the candidate's real team process, including code review, QA, deployment, and monitoring after release.

**Follow-up 1:** How does your team handle changing requirements after implementation has started?
**Follow-up 2:** What does Definition of Done mean in your team?

**✅ Strong signals:**
- Connects SDLC stages to actual team practices.
- Understands that deployment and maintenance are part of delivery, not someone else's problem.
- Mentions feedback loops such as QA, review, or monitoring.

**⚠️ Weak signals:**
- Describes the process as only "code and push."
- Has no awareness of what happens after their code is merged.
- Cannot explain how work reaches production.

---

<!-- meta group:agile complexity:2 -->
**Q2. What are the key ceremonies in Scrum and what is the purpose of each?**

**Model Answer:** Sprint Planning selects work for the sprint and aligns the team on scope. The Daily Standup is a short coordination meeting focused on progress and blockers, not a status report to management. Sprint Review demonstrates the increment to stakeholders and gathers product feedback. Retrospective inspects the team's process and identifies improvements. Backlog refinement is also common, even though it is not one of the formal time-boxed events in the Scrum Guide in the same way as the others.

**Follow-up 1:** What is the difference between velocity and capacity?
**Follow-up 2:** Why is a retrospective different from a sprint review?

**✅ Strong signals:**
- Can explain the purpose of each ceremony, not just list names.
- Understands the standup is for team coordination, not manager reporting.
- Knows process improvement belongs in the retrospective.

**⚠️ Weak signals:**
- Cannot name the ceremonies.
- Treats standup as a status update for leadership.
- Has no idea why retrospectives matter.

---

<!-- meta group:quality complexity:2 -->
**Q3. What is the difference between Definition of Ready and Definition of Done?**

**Model Answer:** Definition of Ready describes the minimum conditions for work to be considered ready to start, such as clarified requirements, acceptance criteria, and identified dependencies. Definition of Done describes the conditions required for work to be considered complete, such as implemented code, tests, review, documentation updates, and passing CI. Ready reduces ambiguity before development starts, while Done protects quality before work is declared finished. Teams that blur the two often start unclear work and finish it inconsistently.

**Follow-up 1:** What would you include in a good Definition of Done for a backend team?
**Follow-up 2:** Why is it risky to start work that is not truly ready?

**✅ Strong signals:**
- Clearly distinguishes entry criteria from completion criteria.
- Gives realistic examples for both definitions.
- Connects the concepts to planning quality and delivery quality.

**⚠️ Weak signals:**
- Thinks the two phrases mean the same thing.
- Gives vague answers like "done means coded."
- Has never worked with explicit working agreements.

---

<!-- meta group:agile complexity:3 -->
**Q4. What estimation techniques do you know? How do you handle uncertainty in estimates?**

**Model Answer:** Common estimation techniques include story points, planning poker, t-shirt sizing, three-point estimation, and time-based estimates for well-understood tasks. Good engineers handle uncertainty by breaking work down, calling out dependencies and unknowns, and communicating ranges instead of false precision. Estimates should be treated as planning tools, not guarantees detached from changing information. The most useful estimate is one that helps the team make decisions while remaining honest about uncertainty.

**Follow-up 1:** What do you do when someone asks you to cut an estimate in half without reducing scope?
**Follow-up 2:** What causes the biggest estimation errors in practice?

**✅ Strong signals:**
- Uses ranges or confidence levels when uncertainty is high.
- Breaks large work into smaller pieces to estimate better.
- Understands that hidden dependencies and unclear requirements distort estimates.

**⚠️ Weak signals:**
- Gives single-point estimates with false confidence.
- Changes estimates to satisfy pressure instead of discussing scope or risk.
- Cannot name any estimation approach.

---

<!-- meta group:quality complexity:3 -->
**Q5. What does code review mean to you? What do you look for in a good code review?**

**Model Answer:** Code review is a quality, design, and knowledge-sharing activity, not just a gate before merging. In a good review, I look for correctness, security, edge cases, test quality, readability, and whether the change fits the architecture and team conventions. I also look at whether the PR is scoped well enough to review effectively. Good review comments are specific, respectful, and distinguish blockers from suggestions. Linters should handle style where possible so human review time can focus on meaningful engineering concerns.

**Follow-up 1:** How do you handle disagreement during a code review?
**Follow-up 2:** What is the difference between a blocking and non-blocking review comment?

**✅ Strong signals:**
- Treats review as collaboration and knowledge sharing.
- Prioritizes correctness, tests, and architecture over personal style preferences.
- Can explain how to disagree constructively.

**⚠️ Weak signals:**
- Focuses only on formatting or minor style issues.
- Turns review into a personal battle.
- Has no concept of blocker vs suggestion.

---

<!-- meta group:devops complexity:3 -->
**Q6. What is Continuous Integration? What practices make a CI pipeline effective?**

**Model Answer:** Continuous Integration means developers integrate code into a shared branch frequently and validate those changes with automated build and test steps. An effective CI pipeline is fast enough to give timely feedback, reliable enough that failures are trusted, and broad enough to catch meaningful problems before merge. Good practices include fail-fast ordering, automated tests, code-quality checks, security scanning, deterministic environments, and keeping the main branch green. CI is as much about team behavior and discipline as it is about tooling.

**Follow-up 1:** What is the difference between Continuous Integration and Continuous Delivery?
**Follow-up 2:** What usually makes CI pipelines slow, and how would you improve them?

**✅ Strong signals:**
- Knows CI is more than "running tests somewhere."
- Talks about fast feedback and keeping the main branch healthy.
- Mentions caching, parallelism, or flaky-test reduction when discussing speed.

**⚠️ Weak signals:**
- Cannot explain why frequent integration matters.
- Has no opinion on what makes a pipeline effective.
- Accepts broken main branches as normal.

---

### 2.9 Modern VCS
**[Mandatory | Expected: Average (4/6) | 5 min]**

---

<!-- meta group:git-basics complexity:2 -->
**Q1. What is `.gitignore` and what should you always include in it for a Java project?**

**Model Answer:** `.gitignore` tells Git which file patterns should not be tracked. In a Java project, that usually includes build output such as `target/` or `build/`, compiled class files, IDE metadata like `.idea/` or `*.iml`, local environment files, OS junk files, and anything containing secrets or certificates. The goal is to keep the repository clean, reproducible, and free of machine-specific or sensitive artifacts. If a secret is accidentally committed, removing it from the working tree is not enough; the secret usually needs to be rotated and removed from Git history as well.

**Follow-up 1:** How do you remove a file that was already committed to Git history?
**Follow-up 2:** What is the difference between `.gitignore` and `.gitkeep`?

**✅ Strong signals:**
- Knows compiled output and IDE files should not be tracked.
- Understands that secrets in history must be rotated, not just deleted locally.
- Can explain `.gitkeep` as a convention for empty directories.

**⚠️ Weak signals:**
- Commits build artifacts or IDE metadata casually.
- Thinks deleting a tracked secret file removes it from history.
- Cannot explain what `.gitignore` does.

---

<!-- meta group:workflows complexity:2 -->
**Q2. What is the difference between `git merge` and `git rebase`? When would you use each?**

**Model Answer:** `git merge` combines branches and may create a merge commit that preserves the true branch history. `git rebase` rewrites commits so they appear on top of another base, creating a cleaner linear history. Rebase is useful for cleaning up a local feature branch before review, while merge is often used to integrate work without rewriting already shared history. The golden rule is to avoid rebasing shared branches that other people are already using, because it rewrites commit identities and can disrupt collaborators.

**Follow-up 1:** What is the risk of force-pushing after a rebase?
**Follow-up 2:** What is interactive rebase and when is it useful?

**✅ Strong signals:**
- Understands linear versus non-linear history clearly.
- Knows why rebasing shared history is risky.
- Can explain interactive rebase for squashing or rewording commits.

**⚠️ Weak signals:**
- Thinks merge and rebase are effectively the same command.
- Uses force-push without understanding the consequences.
- Cannot explain why anyone would choose one workflow over the other.

---

<!-- meta group:workflows complexity:2 -->
**Q3. Describe the git flow branching strategy. What branches does it define?**

**Model Answer:** Git Flow defines long-lived `main` and `develop` branches plus supporting `feature/*`, `release/*`, and `hotfix/*` branches. Features branch from develop and merge back there, releases branch from develop for stabilization, and hotfixes branch from main for urgent production fixes before merging back to both main and develop. This model gives structure for scheduled releases, but it adds process overhead and longer-lived branches. Many teams with frequent deployment needs prefer trunk-based development instead because it integrates changes earlier.

**Follow-up 1:** How does trunk-based development differ from git flow?
**Follow-up 2:** Why must a hotfix be merged back to both `main` and `develop` in git flow?

**✅ Strong signals:**
- Can name the major git flow branches correctly.
- Understands the release-management motivation behind the model.
- Knows trunk-based development as a modern alternative.

**⚠️ Weak signals:**
- Cannot explain more than `main` and feature branches.
- Treats branching strategies as arbitrary ceremony.
- Has never considered how release cadence influences branch strategy.

---

<!-- meta group:collaboration complexity:3 -->
**Q4. How do you resolve a merge conflict? Walk me through the process.**

**Model Answer:** First inspect the conflicted files with `git status`, then open each file and read the conflict markers showing the competing changes. Decide on the correct final content, which may be one side, the other, or a merged combination, then remove the markers and stage the resolved files with `git add`. After that, continue the merge or rebase with the appropriate Git command. Good engineers also prevent conflicts by keeping branches short-lived, rebasing or merging from main frequently, and communicating with teammates when overlapping changes are likely.

**Follow-up 1:** How do you abort a merge or rebase if resolution goes wrong?
**Follow-up 2:** When is a visual merge tool helpful compared with manual editing?

**✅ Strong signals:**
- Knows the end-to-end conflict-resolution workflow.
- Understands conflict markers and how to remove them safely.
- Mentions prevention strategies, not just cleanup.

**⚠️ Weak signals:**
- Panics or avoids conflicts instead of understanding them.
- Does not know how to continue or abort a conflicted operation.
- Resolves conflicts blindly without understanding the desired final state.

---

<!-- meta group:collaboration complexity:3 -->
**Q5. What makes a good git commit message? Why does it matter?**

**Model Answer:** A good commit message describes the change clearly and briefly, and ideally explains why the change was needed when that is not obvious from the diff alone. Good commit history helps reviewers understand intent, makes `git log`, `git blame`, and `git bisect` more useful, and supports automation such as changelog generation with Conventional Commits. Messages like `fix(auth): prevent duplicate session creation on concurrent login` are much more useful than `fix` or `changes`. The point is not aesthetics; it is future maintainability and traceability.

**Follow-up 1:** What are Conventional Commits and how do they help automation?
**Follow-up 2:** How does good commit history help during incident investigation?

**✅ Strong signals:**
- Distinguishes between a vague message and an intent-revealing one.
- Knows the value of commit history for debugging and release notes.
- Understands that message quality is about maintainability, not formality for its own sake.

**⚠️ Weak signals:**
- Uses commit messages like `fix` or `wip` routinely.
- Thinks commit message style has no practical impact.
- Cannot explain how Git history is used after merge.

---

<!-- meta group:collaboration complexity:3 -->
**Q6. What is a pull request and what makes a good PR?**

**Model Answer:** A pull request is a proposal to merge a branch into another branch, usually with code review and automated checks before merge. A good PR is focused on one concern, small enough to review thoughtfully, has a clear description of what changed and why, and includes enough testing evidence for reviewers to validate the change. Good PRs also respond constructively to feedback and avoid mixing unrelated refactors with functional changes. Small, coherent PRs improve review quality and reduce the chance of serious issues slipping through.

**Follow-up 1:** When is a draft PR useful?
**Follow-up 2:** What should you do if a PR has become too large to review well?

**✅ Strong signals:**
- Values small, single-purpose PRs.
- Includes testing notes or screenshots where relevant.
- Knows draft PRs are useful for early feedback before final review.

**⚠️ Weak signals:**
- Thinks very large PRs are normal and fine.
- Opens PRs without description or testing context.
- Treats review feedback as a nuisance instead of collaboration.

---

### 2.10 CI/CD
**[Optional | Expected: Basic (2/6) | ~5 min if time allows]**

---

<!-- meta group:pipelines complexity:2 -->
**Q1. What is the difference between Maven and Gradle? What are the main Maven build lifecycle phases?**

**Model Answer:** Maven and Gradle are both build tools for Java projects. Maven uses a convention-heavy XML configuration model and a standard lifecycle with phases such as validate, compile, test, package, verify, install, and deploy. Gradle uses a more flexible DSL and often offers faster incremental builds and more customization. Maven is still extremely common in enterprise Java, while Gradle is popular in Android and many modern JVM projects. A middle developer should be comfortable navigating whichever build tool the project uses rather than treating it as magic.

**Follow-up 1:** What is the difference between `mvn install` and `mvn deploy`?
**Follow-up 2:** What do dependency scopes such as `test` and `provided` mean?

**✅ Strong signals:**
- Knows the main Maven phases in order.
- Can compare configuration style and flexibility between the tools.
- Understands basic dependency-scope meaning.

**⚠️ Weak signals:**
- Can only run `mvn clean install` without knowing what it does.
- Cannot explain what a lifecycle phase is.
- Has never looked inside a `pom.xml` or build file.

---

<!-- meta group:pipelines complexity:2 -->
**Q2. What does CI/CD mean and why does it matter for a development team?**

**Model Answer:** Continuous Integration means developers integrate changes frequently and validate them automatically with builds and tests. Continuous Delivery means the system is always in a releasable state, while Continuous Deployment goes one step further and deploys automatically to production when checks pass. CI/CD matters because it reduces integration risk, shortens feedback loops, and makes releases smaller and safer. It also encourages discipline around automation, test quality, and keeping the main branch healthy.

**Follow-up 1:** What tools have you used for CI/CD?
**Follow-up 2:** What stages would you expect in a typical Java pipeline?

**✅ Strong signals:**
- Distinguishes Continuous Delivery from Continuous Deployment.
- Connects CI/CD to team workflow and release safety.
- Can name real tools such as GitHub Actions, GitLab CI, or Jenkins.

**⚠️ Weak signals:**
- Thinks CI/CD just means "run tests automatically."
- Cannot explain the value of frequent integration.
- Does not know any CI tooling.

---

<!-- meta group:pipelines complexity:2 -->
**Q3. What is the difference between a CI and a CD pipeline? What does each contain?**

**Model Answer:** A CI pipeline is focused on validating code changes before merge or before they are accepted as releasable. It usually includes compilation, unit tests, integration tests, code-quality checks, security scanning, and artifact creation. A CD pipeline takes validated artifacts and moves them through deployment environments, such as staging and production, often with smoke tests, rollout controls, and approval steps. The separation matters because validation and release are related but distinct responsibilities.

**Follow-up 1:** Where in the pipeline should Docker image scanning happen?
**Follow-up 2:** What is the difference between Continuous Delivery and Continuous Deployment?

**✅ Strong signals:**
- Can describe the contents of both pipeline types concretely.
- Understands artifact creation versus artifact promotion.
- Mentions deployment safety checks such as smoke tests or approvals.

**⚠️ Weak signals:**
- Cannot explain how CI and CD differ in practice.
- Has no idea where deployment steps belong.
- Thinks the pipeline ends once tests pass.

---

<!-- meta group:practices complexity:3 -->
**Q4. What are GitHub Actions / GitLab CI? How do you define a pipeline as code?**

**Model Answer:** GitHub Actions and GitLab CI are CI/CD platforms that let you define automated workflows in version-controlled YAML files. In GitHub Actions, workflows live in `.github/workflows/*.yml` and are composed of jobs and steps triggered by events such as push or pull_request. In GitLab CI, the pipeline is defined in `.gitlab-ci.yml` using jobs and stages. Pipeline as code means the automation definition lives in the repository, can be reviewed like any other change, and evolves with the application rather than living as hidden GUI configuration.

**Follow-up 1:** How do you store secrets safely in GitHub Actions?
**Follow-up 2:** What is a matrix build and when is it useful?

**✅ Strong signals:**
- Understands the benefits of versioned, reviewable pipeline definitions.
- Knows secrets should come from platform-managed secret stores, not hardcoded YAML.
- Can explain matrix builds for testing multiple versions or environments.

**⚠️ Weak signals:**
- Hardcodes secrets into pipeline configuration.
- Has no idea what pipeline as code means.
- Cannot explain jobs, stages, or workflow triggers.

---

### 2.11 AI-Augmented Development *(Optional — include if time allows)*

> **Obligation:** Optional | **Expected Proficiency:** Applied | **Time Budget:** 10 min

<!-- meta group:tooling-basics complexity:2 -->
**Q1. Which AI coding tools do you use in your daily development workflow? How do you use them?**

**Model Answer:** Common tools: GitHub Copilot (inline completions, chat, code review), Cursor (AI-first IDE), ChatGPT/Claude for explanation and design discussions, CoPilot Chat for code explanation and test generation. Daily uses: (1) Boilerplate generation (DTO classes, test skeletons, Dockerfile); (2) Code explanation ("explain this regex"); (3) Test generation for existing methods; (4) Documentation (Javadoc from code); (5) Debugging assistance (paste error + stack trace for analysis); (6) Research (compare technologies, explain patterns). Key habit: validate AI suggestions before accepting — do not blindly accept code.

**Follow-up 1:** What types of tasks do you NOT use AI tools for?
**Follow-up 2:** How do you verify that AI-generated code is correct?

**✅ Strong signals:**
- Uses AI as accelerator not replacement; validates AI output (reviews, tests); does not use AI for security-critical code decisions without review
- Specific tool knowledge; concrete daily examples

**⚠️ Weak signals:**
- Never uses AI tools (missed opportunity) OR blindly accepts all AI output; cannot describe validation process

---

<!-- meta group:prompt-engineering complexity:2 -->
**Q2. How do you write an effective prompt to get useful code help from an AI assistant?**

**Model Answer:** Effective prompt components: (1) Context: language, framework, constraints ("In Java 17 with Spring Boot 3.2..."); (2) Task description: specific and concrete ("Write a method that..."); (3) Input/output specification: "takes a List<Order>, returns Map<Status, Long>"; (4) Constraints: "use Java Streams, avoid external libraries, handle nulls"; (5) Examples: provide sample input/output if complex; (6) Format instruction: "Return only the method, no class wrapper." Iteration: if first response is wrong, explain what's incorrect and ask for refinement — don't start over.

**Follow-up 1:** What is "few-shot prompting" and when is it useful?
**Follow-up 2:** How do you use AI to help understand a complex piece of legacy code?

**✅ Strong signals:**
- Few-shot: provide 2-3 examples in prompt to guide format/style; legacy code: paste method + "explain step by step what this does and identify potential bugs"
- Knows iterative refinement vs starting over; context window awareness for large code

**⚠️ Weak signals:**
- One-line prompts with no context; gives up if first response is wrong; cannot describe prompting technique

---

<!-- meta group:tooling-basics complexity:3 -->
**Q3. How do you use AI tools to accelerate code review and test writing?**

**Model Answer:** Code review with AI: (1) Paste PR diff + "identify potential bugs, security issues, and missing edge cases"; (2) "What are the failure modes of this method?"; (3) "Suggest improvements to make this more testable." Test writing with AI: (1) Paste method signature + Javadoc → "write JUnit 5 tests covering: happy path, null input, boundary values, exception cases"; (2) "Generate test data using the Builder pattern for this entity"; (3) Use AI for test skeleton, then fill in domain-specific assertions. Validation: run generated tests, fix failures, check that tests actually assert meaningful behaviour (mutation testing).

**Follow-up 1:** What types of test bugs does AI-generated code commonly contain?
**Follow-up 2:** How do you prevent AI from generating tests that always pass regardless of implementation?

**✅ Strong signals:**
- AI test bugs: missing assertions (test runs but never fails), wrong expected values, missing edge cases; mutation testing to detect empty assertions
- Reviews AI-generated tests as critically as production code

**⚠️ Weak signals:**
- Accepts AI tests without running them; no awareness of "always passes" problem; uses AI test output without review

---

<!-- meta group:ai-risk complexity:3 -->
**Q4. What data privacy considerations do you follow when using AI coding tools?**

**Model Answer:** Rules: (1) No PII in prompts — never paste customer data, user emails, personal info; (2) No credentials — no API keys, passwords, connection strings; (3) No confidential architecture — internal IP, unreleased product details, sensitive business logic to external AI services; (4) Company policy: check approved tool list — use enterprise-licensed tools (GitHub Copilot for Business) not personal accounts with company code; (5) Code confidentiality: some companies prohibit pasting source code to external LLMs; (6) No production data for debugging — anonymise/redact first.

**Follow-up 1:** What is the difference between using GitHub Copilot for Business vs personal account?
**Follow-up 2:** How do you debug a production issue using AI tools without leaking sensitive data?

**✅ Strong signals:**
- Copilot for Business: no code used for model training, IP indemnity, audit logs; debug with AI: redact PII, use synthetic example reproducing the pattern not real data
- Knows company AI policy; checks before using new AI tool

**⚠️ Weak signals:**
- Pastes production data to AI; no credential safety; uses personal AI account for company code; unaware of data usage policies

---

<!-- meta group:ai-risk complexity:3 -->
**Q5. Have you experienced AI tools generating incorrect or misleading code? How do you handle it?**

**Model Answer:** Common AI failure modes: (1) Outdated API (training data cutoff — suggests deprecated methods); (2) Hallucinated types/methods that don't exist; (3) Correct-looking but logically wrong (plausible not correct); (4) Missing edge cases (null checks, concurrent access); (5) Security antipatterns (string concatenation in SQL, MD5 for passwords). Handling: (1) Never trust without review; (2) Run tests immediately; (3) Verify against official docs; (4) For security code: additional senior review regardless; (5) Mental model: AI is a knowledgeable but fallible colleague — always verify.

**Follow-up 1:** How do you detect that an AI-suggested library method doesn't exist?
**Follow-up 2:** What is the most dangerous type of AI code error in production?

**✅ Strong signals:**
- Compile-time detection for non-existent methods; most dangerous: security antipatterns (SQL injection, weak crypto) or data corruption bugs that pass tests
- Uses AI suggestions as starting point, not final answer

**⚠️ Weak signals:**
- Blindly trusts AI output; no verification habit; "AI is usually right"; cannot name failure modes

---

<!-- meta group:agentic-workflows complexity:3 -->
**Q6. What are AI coding agents? Give an example of how you would use one in a development task.**

**Model Answer:** AI coding agents: systems that autonomously execute multi-step development tasks using tools (file read/write, terminal commands, browser, test runner). Examples: GitHub Copilot Workspace, Cursor Agents, Claude Code, Devin. Use case example: "Fix failing test in AuthServiceTest" → agent reads test file, reads AuthService, identifies mismatch, edits AuthService.java, runs tests, confirms green. Developer reviews changes. Good for: well-defined bug fixes, boilerplate generation, refactoring with clear spec, dependency updates. Not good for: vague requirements, decisions requiring business context, new feature architecture.

**Follow-up 1:** What is the key difference between a chat-based AI assistant and an AI coding agent?
**Follow-up 2:** How do you review changes made by an AI coding agent?

**✅ Strong signals:**
- Agent has tools (file system, terminal) and acts autonomously vs chat which only generates text; review: git diff to understand all changes, run tests, check for unintended side effects
- Applies same code review standards to agent output as human code

**⚠️ Weak signals:**
- Cannot distinguish agent from chat; merges agent changes without review; thinks agents are fully autonomous and trustworthy

---

<!-- meta group:agentic-workflows complexity:4 -->
**Q7. How do you evaluate whether an AI-generated solution is production-ready?**

**Model Answer:** Evaluation checklist: (1) Correctness: does it pass all tests? Are edge cases covered? (2) Security: any SQL injection, hardcoded secrets, missing input validation, weak crypto? (3) Performance: any N+1 queries, unnecessary blocking calls, missing indexes? (4) Error handling: null checks, exception handling, meaningful error messages? (5) Observability: logging at appropriate level, metrics? (6) Standards: follows team conventions, code style, architecture patterns? (7) Tests: are AI-generated tests actually testing the right things? Run mutation tests. (8) Domain correctness: does it implement the right business logic (AI doesn't know your domain)?

**Follow-up 1:** Which checklist item is most commonly skipped when reviewing AI-generated code?
**Follow-up 2:** How does mutation testing help validate AI-generated tests?

**✅ Strong signals:**
- Domain correctness is most skipped (AI cannot know business rules); mutation testing: mutates production code and checks if tests fail — if tests still pass after mutation, they don't test real behaviour
- Systematic checklist not gut feel

**⚠️ Weak signals:**
- "Looks correct" = production ready; no systematic review; no mutation testing awareness; ignores domain correctness

---

## PHASE 3 — PRACTICAL TASKS (15 min)

> **Instructions for interviewer:** Present one task at a time. Let the candidate think out loud. Do not interrupt unless they are completely stuck. Observe their approach, not just the final answer.

---

### Task 1 — Coding with Java Streams (5 min)

**Task Description:**
> Given a list of `Order` objects (each with `customerId: String`, `amount: double`), write a method using Java Streams that returns a `Map<String, Double>` mapping each customer ID to the **total amount** of all their orders.

```java
record Order(String customerId, double amount) {}

// Write this method:
public Map<String, Double> getTotalPerCustomer(List<Order> orders) {
    // your implementation here
}
```

**Java Model Solution:**
```java
public Map<String, Double> getTotalPerCustomer(List<Order> orders) {
    return orders.stream()
        .collect(Collectors.groupingBy(
            Order::customerId,
            Collectors.summingDouble(Order::amount)
        ));
}
```

**Evaluation Criteria:**
- Uses `Collectors.groupingBy` with a downstream collector — **required**.
- Uses method references or lambdas cleanly.
- Handles potential null or empty list gracefully (bonus: mention `Objects.requireNonNull`, or `Optional`).
- Can extend: "What if you only want the top 3 customers by total?" — expects sorting the entry set by value descending and limiting to 3.

**Time:** 5 minutes. If stuck after 2 minutes, hint: "Think about `Collectors.groupingBy` with a downstream collector."

---

### Task 2 — Unit Test Writing (5 min)

**Task Description:**
> Here is a discount calculator method. Write a complete JUnit 5 + Mockito test class for it, covering all branches.

```java
public class DiscountService {
    private final CustomerRepository customerRepository;

    public DiscountService(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }

    public double calculateDiscount(String customerId, double orderAmount) {
        Customer customer = customerRepository.findById(customerId)
            .orElseThrow(() -> new IllegalArgumentException("Customer not found"));
        if (customer.isPremium() && orderAmount >= 100) {
            return orderAmount * 0.20;
        } else if (orderAmount >= 200) {
            return orderAmount * 0.10;
        }
        return 0;
    }
}
```

**Java Model Solution:**
```java
@ExtendWith(MockitoExtension.class)
class DiscountServiceTest {

    @Mock
    private CustomerRepository customerRepository;

    @InjectMocks
    private DiscountService discountService;

    @Test
    void premiumCustomer_orderOver100_gets20PercentDiscount() {
        Customer customer = new Customer("c1", true); // premium
        when(customerRepository.findById("c1")).thenReturn(Optional.of(customer));

        double discount = discountService.calculateDiscount("c1", 150.0);

        assertThat(discount).isEqualTo(30.0); // 150 * 0.20
    }

    @Test
    void nonPremiumCustomer_orderOver200_gets10PercentDiscount() {
        Customer customer = new Customer("c2", false);
        when(customerRepository.findById("c2")).thenReturn(Optional.of(customer));

        double discount = discountService.calculateDiscount("c2", 250.0);

        assertThat(discount).isEqualTo(25.0); // 250 * 0.10
    }

    @Test
    void nonPremiumCustomer_orderUnder200_getsNoDiscount() {
        Customer customer = new Customer("c3", false);
        when(customerRepository.findById("c3")).thenReturn(Optional.of(customer));

        double discount = discountService.calculateDiscount("c3", 50.0);

        assertThat(discount).isEqualTo(0.0);
    }

    @Test
    void unknownCustomer_throwsIllegalArgumentException() {
        when(customerRepository.findById("unknown")).thenReturn(Optional.empty());

        assertThrows(IllegalArgumentException.class,
            () -> discountService.calculateDiscount("unknown", 100.0));
    }
}
```

**Evaluation Criteria:**
- Covers all four branches: premium+over100, non-premium+over200, non-premium+under200, customer not found.
- Uses `@ExtendWith(MockitoExtension.class)`, `@Mock`, `@InjectMocks`.
- Uses `assertThrows` for exception case.
- Descriptive test method names.
- Does NOT start a Spring context.

**Time:** 5 minutes. If stuck, hint: "How many `if` branches does the method have?"

---

### Task 3 — Debugging (5 min)

**Task Description:**
> The following code throws a `ConcurrentModificationException` at runtime. Can you identify the bug and fix it?

```java
public List<String> removeShortWords(List<String> words) {
    for (String word : words) {
        if (word.length() < 4) {
            words.remove(word); // BUG HERE
        }
    }
    return words;
}
```

**Expected Answer:**
The bug is modifying the `words` list while iterating over it with a for-each loop. A for-each loop uses an `Iterator` internally, and modifying the collection directly (not through the iterator) invalidates the iterator, causing `ConcurrentModificationException`.

**Java Model Solutions:**

```java
// Option 1: Use Iterator explicitly
public List<String> removeShortWords(List<String> words) {
    Iterator<String> it = words.iterator();
    while (it.hasNext()) {
        if (it.next().length() < 4) {
            it.remove(); // safe removal through iterator
        }
    }
    return words;
}

// Option 2: Use removeIf (Java 8+, cleanest)
public List<String> removeShortWords(List<String> words) {
    words.removeIf(word -> word.length() < 4);
    return words;
}

// Option 3: Collect into a new list
public List<String> removeShortWords(List<String> words) {
    return words.stream()
        .filter(word -> word.length() >= 4)
        .collect(Collectors.toList());
}
```

**Evaluation Criteria:**
- Correctly identifies `ConcurrentModificationException` root cause without being told the exception name.
- Provides at least one valid fix.
- **Bonus:** mentions `removeIf` or the stream solution as the modern idiomatic approach.
- **Strong bonus:** can explain that `CopyOnWriteArrayList` would also avoid this (but at a performance cost).

**Time:** 5 minutes. If stuck after 2 minutes, hint: "What happens when you modify a collection while iterating it?"

---

## PHASE 4 — BEHAVIORAL QUESTIONS (5 min)

> **Instructions:** Pick 2–3 questions based on time and earlier signals. Use STAR probing if answers are vague.

---

**Q1: Tell me about a time you received critical feedback during a code review. How did you handle it?**

- **Good answer pattern:** Describes specific feedback, explains how they processed it, what they changed, and what they learned. Shows openness to growth.
- **Weak answer pattern:** "I don't really get negative feedback" or "My reviewer was wrong and I told them so" or overly vague "I fixed it and moved on."

---

**Q2: How do you handle technical debt in your current project? Can you give a specific example?**

- **Good answer pattern:** Identifies specific debt, explains the trade-off decision (why it was incurred), describes steps taken to manage or reduce it (separate tasks, refactoring sprints, gradual improvement).
- **Weak answer pattern:** "We just have a lot of legacy code, nothing I can do" or "Technical debt doesn't really exist in our project."

---

**Q3: Describe a time when you had a disagreement with a QA engineer about a bug or test approach. What happened?**

- **Good answer pattern:** Shows respect for QA's role, describes the discussion with evidence and reasoning, reached a constructive resolution. May have changed their mind or convinced the QA.
- **Weak answer pattern:** "Developers and QA always argue, it's normal." or blaming the QA without any self-reflection.

---

**Q4: You have two urgent tasks assigned to you with the same deadline. How do you decide what to do first?**

- **Good answer pattern:** Clarifies business impact and dependencies, communicates proactively to stakeholders, proposes a solution (scope reduction, delegation, overtime if warranted), does not silently drop one task.
- **Weak answer pattern:** "I just do them in order" or "I work harder" without any stakeholder communication or prioritization reasoning.

---

## PHASE 5 — WRAP-UP (3 min)

### Candidate Questions

Give the candidate 2–3 minutes to ask questions. Strong Middle candidates typically ask:

1. **"What does the onboarding process look like for this team — how do new engineers get up to speed?"** — shows interest in team integration and realistic expectations.
2. **"What is the biggest technical challenge the team is facing right now?"** — shows technical curiosity and desire to contribute.
3. **"How does the team handle technical debt — is there dedicated time for refactoring?"** — shows engineering maturity.
4. **"What does career growth look like from Middle to Senior on this team?"** — shows ambition and forward-thinking.
5. **"How much autonomy do Middle developers have in design decisions?"** — shows desire for ownership.

### Closing Notes

- Thank the candidate for their time.
- Explain next steps in the process (timeline, who will follow up).
- Do not give verbal hire/no-hire signals during the interview.
- Immediately complete the assessment template (Phase 6) while memory is fresh.

---

## PHASE 6 — ASSESSMENT TEMPLATE

```
CANDIDATE: _______________  DATE: ___________  INTERVIEWER: _______________

TECHNICAL SCORES (1=Zero, 2=Basic, 3=Entry, 4=Average, 5=Good, 6=Expert)
┌─────────────────────────────────┬────────┬──────────┬───────────────────────┐
│ Area                            │ Score  │ Expected │ Notes                 │
├─────────────────────────────────┼────────┼──────────┼───────────────────────┤
│ Java Core                       │  /6    │ 4 (Avg)  │                       │
│ Frameworks & Spring             │  /6    │ 4 (Avg)  │                       │
│ Data Storages                   │  /6    │ 4 (Avg)  │                       │
│ Architecture & Design           │  /6    │ 4 (Avg)  │                       │
│ Testing                         │  /6    │ 4 (Avg)  │                       │
│ API Design                      │  /6    │ 4 (Avg)  │                       │
│ Infrastructure                  │  /6    │ 3 (Entry)│                       │
│ SW Dev Processes                │  /6    │ 3 (Entry)│                       │
│ Modern VCS                      │  /6    │ 4 (Avg)  │                       │
│ CI/CD (optional)                │  /6    │ 2 (Basic)│                       │
└─────────────────────────────────┴────────┴──────────┴───────────────────────┘
Technical Average: ___ / 6

SOFT SKILLS (1–5)
Communication:      ___ / 5
Problem-Solving:    ___ / 5
Culture Fit:        ___ / 5

OVERALL SCORE = (Technical avg/6 × 5 × 0.50) + (Problem-solving × 0.30) + (Communication × 0.10) + (Culture fit × 0.10) = ___

SENIORITY RECOMMENDATION: [ ] Hire as Middle  [ ] Hire as Junior  [ ] No Hire
HIRE DECISION: [ ] Hire  [ ] No Hire  [ ] On Hold

JUSTIFICATION: _______________________________________________
RED FLAGS OBSERVED: _______________________________________________
STRENGTHS: _______________________________________________
```
