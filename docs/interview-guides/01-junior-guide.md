# Java Technical Interview Guide — Junior Level (TE04)

> **Level:** Junior (TE04) | **Experience:** 1–2 years | **Duration:** 60 minutes

---

## PHASE 0 — GUIDE HEADER

### Purpose

This interview validates whether the candidate possesses foundational Java knowledge, basic understanding of the Spring ecosystem, relational databases, OOP principles, version control, and testing practices sufficient to contribute to a team under moderate supervision. The goal is **not** to find experts, but to confirm the candidate can learn quickly, understands core concepts, and will not be a liability on a production codebase.

### Expected Competencies (from Competency Matrix)

| Competency Area              | Expected Proficiency | Proficiency Description                                      |
|------------------------------|----------------------|--------------------------------------------------------------|
| Java Core                    | **Average (4)**      | Comfortable with collections, generics, streams, exceptions  |
| Frameworks & Spring          | **Average (4)**      | Understands IoC/DI, knows main Spring modules                |
| Data Storages                | **Entry (3)**        | Can write basic SQL, understands JOINs                       |
| Software Architecture        | **Entry (3)**        | Knows OOP principles, can name at least one design pattern   |
| Testing                      | **Entry (3)**        | Understands unit tests, has used JUnit or Mockito            |
| Modern VCS (Git)             | **Entry (3)**        | Can use git for daily tasks (clone, commit, push, branch)    |
| API Design                   | **Entry (3)**        | Knows HTTP/HTTPS, REST basics *(optional)*                   |
| SW Development Processes     | **Entry (3)**        | Aware of SDLC phases *(optional)*                            |

### Evaluation Criteria

- **Conceptual understanding:** Can the candidate explain *why*, not just *what*?
- **Practical awareness:** Has the candidate applied these concepts in real code?
- **Learning potential:** Does the candidate acknowledge gaps and reason through unknowns?
- **Communication:** Can the candidate explain technical ideas clearly and concisely?

### 🚩 Red Flags

1. 🚩 Cannot explain the difference between `==` and `.equals()` for objects — indicates superficial Java knowledge.
2. 🚩 Has never written or run a unit test — unacceptable even at junior level.
3. 🚩 Cannot describe what a `NullPointerException` is or how to avoid it.
4. 🚩 Has never used Git beyond a basic `git clone` — cannot participate in team workflows.
5. 🚩 Cannot name any OOP principle or explain encapsulation with an example.
6. 🚩 Describes Spring only as "a framework I used at university" with zero understanding of DI or IoC.
7. 🚩 Dismissive or defensive when asked follow-up questions; unwilling to reason through unknowns.
8. 🚩 Cannot write a simple `SELECT ... WHERE` SQL query from scratch.

### Interview Duration & Time Budget

| Phase | Description                        | Duration |
|-------|------------------------------------|----------|
| 0     | Setup / intro                      | 2 min    |
| 1     | Opening & Ice-breakers             | 5 min    |
| 2     | Technical Deep Dive                | 35 min   |
| 3     | Practical Tasks                    | 10 min   |
| 4     | Behavioral Questions               | 5 min    |
| 5     | Wrap-up / Candidate Questions      | 3 min    |
| —     | **Total**                          | **60 min** |

---

## PHASE 1 — OPENING & ICE-BREAKERS (5 min)

> **Interviewer note:** Keep this light. The goal is to lower anxiety and establish rapport. Do not evaluate answers harshly here.

---

**Q1. Tell me a bit about your background and what you've been working on recently.**

- **Purpose:** Understand the candidate's trajectory and get them talking comfortably before technical questions.
- **Interviewer tip:** Listen for the type of projects (web, backend, personal), team size, and whether they speak about work with enthusiasm or detachment.

---

**Q2. How did you start working with Java? Was it a deliberate choice or did it come with the job/course?**

- **Purpose:** Gauge motivation and self-directedness around the language.
- **Interviewer tip:** Candidates who deliberately chose Java often show more depth. Those who "just used it at university" may need extra probing in technical phases.

---

**Q3. What is one thing you built recently that you are proud of — even if it's small?**

- **Purpose:** Reveal what the candidate values in their own work and whether they can articulate technical decisions.
- **Interviewer tip:** Any honest answer is positive. Look for pride in solving a problem, not just delivering features.

---

**Q4. What do you typically do when you get stuck on a problem?**

- **Purpose:** Understand problem-solving habits and self-sufficiency without hand-holding.
- **Interviewer tip:** Good pattern: tries independently → reads documentation → searches → asks a peer. Weak pattern: immediately asks someone else or gives up.

---

**Q5. Is there anything about today's interview format you'd like me to clarify before we start?**

- **Purpose:** Give the candidate agency and reduce test anxiety.
- **Interviewer tip:** Always answer this briefly and honestly. It signals a respectful interview culture.

---

## PHASE 2 — TECHNICAL DEEP DIVE (35 min)

---

### 2.1 Java Core

> **Obligation:** Mandatory | **Expected Proficiency:** Average (4) | **Time Budget:** 10 min

---

<!-- meta group:primitives complexity:1 -->
**Q1. What are the 8 primitive types in Java and what is their purpose?**

**Model Answer:** Java has 8 primitives: byte (8-bit int), short (16-bit int), int (32-bit int), long (64-bit int), float (32-bit float), double (64-bit float), char (16-bit Unicode), boolean (true/false). They are stored on the stack and are not objects, making them faster than their wrapper counterparts (Integer, Long, etc.).

**Follow-up 1:** What is autoboxing and why should you be careful with it?

**Follow-up 2:** When would you use long instead of int?

**✅ Strong signals:**
- Knows all 8; mentions stack vs heap difference; aware of autoboxing overhead

**⚠️ Weak signals:**
- Confuses primitives with wrapper classes; cannot name more than 3

---

<!-- meta group:primitives complexity:2 -->
**Q2. What is autoboxing? What are the potential pitfalls of using wrapper types like `Integer` instead of `int`?**

**Model Answer:** Autoboxing is the automatic conversion Java performs between a primitive type (e.g., `int`) and its corresponding wrapper class (`Integer`). It makes collections and generics usable with primitives without manual conversion. However, there are pitfalls: unboxing a `null` `Integer` throws a `NullPointerException`; comparing two `Integer` objects with `==` instead of `.equals()` gives wrong results for values outside the cached range (-128 to 127); and repeated autoboxing in loops creates many short-lived objects, which increases garbage collection pressure. Performance-critical code should prefer primitives.

**Follow-up 1:** What does `Integer.valueOf(127) == Integer.valueOf(127)` return, and why?

**Follow-up 2:** How does autoboxing interact with method overloading?

**✅ Strong signals:**
- Knows the Integer cache range (-128 to 127)
- Warns about `NullPointerException` on unboxing null
- Mentions GC overhead in tight loops
- Correctly explains `==` vs `.equals()` for objects

**⚠️ Weak signals:**
- Thinks `Integer` and `int` are always interchangeable
- Cannot explain why `==` comparison might fail for large Integer values
- Unaware of the Integer cache mechanism
- Never considered null safety with wrapper types

---

<!-- meta group:primitives complexity:2 -->
**Q3. What is the String pool? How does String interning work?**

**Model Answer:** Java maintains a string pool (part of the heap) where string literals are stored. When you write `String s = "hello"`, Java checks if "hello" already exists in the pool. If it does, the reference is reused — no new object is created. `String.intern()` can force a string created via `new` into the pool. This saves memory for frequently repeated strings.

**Follow-up 1:** What is the difference between `==` and `.equals()` for Strings?

**Follow-up 2:** Why is `new String("hello")` usually bad practice?

**✅ Strong signals:**
- Explains pool reuse; distinguishes `==` (reference) vs equals (content); knows intern()

**⚠️ Weak signals:**
- Says all strings are immutable but cannot explain why or the pool

---

<!-- meta group:oop complexity:2 -->
**Q4. What is an interface in Java, and how does it differ from an abstract class? When would you choose one over the other?**

**Model Answer:** An interface defines a contract — a set of method signatures (and since Java 8, default and static methods) that implementing classes must fulfill. An abstract class is a partial implementation that can contain both abstract and concrete methods, instance fields, and constructors. A class can implement multiple interfaces but extend only one abstract class. Use an interface when you want to define a capability or role that can be applied to otherwise unrelated classes (e.g., `Comparable`, `Serializable`). Use an abstract class when you have shared state or partial implementation that all subclasses must inherit. Java 8 blurred the line with default methods, but interfaces still cannot hold mutable instance state.

**Follow-up 1:** What are `default` methods in interfaces (introduced in Java 8)? Why were they added?

**Follow-up 2:** Can an interface extend another interface in Java?

**✅ Strong signals:**
- Mentions multiple interface implementation vs single class inheritance
- Explains Java 8 default methods and why they were needed (backward compatibility)
- Uses real examples (Comparable, Runnable, Serializable)
- Understands that interfaces cannot hold instance state

**⚠️ Weak signals:**
- Says "interfaces are just like abstract classes but without code" — oversimplified
- Unaware of Java 8 default/static interface methods
- Cannot give a real-world example of when to pick one over the other
- Confuses interface implementation with class extension syntax

---

<!-- meta group:oop complexity:2 -->
**Q5. Explain the difference between method overloading and method overriding.**

**Model Answer:** Overloading is compile-time polymorphism — multiple methods with the same name but different parameter lists in the same class. Overriding is runtime polymorphism — a subclass provides a specific implementation for a method declared in its parent class. Overriding requires the same method signature and return type (or covariant). @Override annotation is used to enforce correct override.

**Follow-up 1:** Can you override a static method?

**Follow-up 2:** Give an example where overloading causes ambiguity.

**✅ Strong signals:**
- Distinguishes compile-time vs runtime; uses @Override correctly; knows static methods cannot be overridden (only hidden)

**⚠️ Weak signals:**
- Confuses the two; thinks overloading requires inheritance

---

<!-- meta group:oop complexity:2 -->
**Q6. What is the difference between final, finally, and finalize?**

**Model Answer:** `final` is a keyword — applied to variables (constant), methods (cannot override), or classes (cannot extend). `finally` is a block in try-catch that always executes regardless of exceptions. `finalize()` is a deprecated method from Object called by GC before collecting an object (unreliable, avoid).

**Follow-up 1:** When would you mark a class as final?

**Follow-up 2:** Why is finalize() deprecated in modern Java?

**✅ Strong signals:**
- Clear distinction of all three; knows finalize is unreliable/deprecated; uses final for immutability

**⚠️ Weak signals:**
- Confuses finally with finalize; does not know final on variables means constant

---

<!-- meta group:oop complexity:2 -->
**Q7. How do you create an immutable class in Java? Why is immutability useful?**

**Model Answer:** To create an immutable class: declare the class `final` (prevents subclassing), make all fields `private final`, provide no setters, initialize all fields through the constructor, and — critically — if a field is a mutable object (like a list), return a defensive copy in the getter and store a copy in the constructor. Immutability is valuable because immutable objects are inherently thread-safe (no synchronization needed), easier to reason about, safe to use as `HashMap` keys, and eliminate entire classes of bugs related to unintended state mutation. `String` in Java is the most well-known immutable class.

**Follow-up 1:** Why must you make defensive copies of mutable fields in an immutable class?

**Follow-up 2:** What is `Collections.unmodifiableList()` and does it make a list truly immutable?

**✅ Strong signals:**
- Mentions all five steps correctly (final class, private final fields, no setters, defensive copies, constructor init)
- Explains thread-safety benefit clearly
- Distinguishes between unmodifiable view and true immutability
- References `String` or records (Java 14+) as examples

**⚠️ Weak signals:**
- Thinks "just add `final` to fields" is sufficient
- Forgets defensive copies for mutable referenced objects
- Cannot explain *why* immutability helps with thread safety
- Unaware of `Collections.unmodifiableList()` limitations

---

<!-- meta group:collections complexity:2 -->
**Q8. What is the difference between `ArrayList` and `LinkedList`? When would you prefer one over the other?**

**Model Answer:** `ArrayList` is backed by a dynamic array, providing O(1) random access by index and O(n) insertions/deletions in the middle because elements must be shifted. `LinkedList` is a doubly-linked list with O(1) insertions/deletions at head or tail but O(n) index-based access. For most read-heavy or iteration-heavy workloads, `ArrayList` is faster due to cache locality. `LinkedList` shines when there are frequent insertions or deletions at both ends (e.g., implementing a deque). In practice, `ArrayList` is the default choice for almost all general-purpose lists.

**Follow-up 1:** What is the initial capacity of an `ArrayList`, and what happens when it is exceeded?

**Follow-up 2:** How would you make a collection thread-safe in Java?

**✅ Strong signals:**
- Mentions Big-O complexity correctly
- Knows about cache locality advantages of arrays
- Mentions `CopyOnWriteArrayList` or `Collections.synchronizedList()` for thread safety
- Considers memory overhead of `LinkedList` nodes

**⚠️ Weak signals:**
- Says "LinkedList is always better for insertions" without qualification
- Cannot explain *why* ArrayList is faster for reads
- Has never considered thread safety for collections
- Confused about `Vector` vs `ArrayList`

---

<!-- meta group:collections complexity:2 -->
**Q9. What is the difference between Comparable and Comparator?**

**Model Answer:** `Comparable` is implemented by the class itself (natural ordering via compareTo). `Comparator` is a separate class/lambda for external/custom ordering. Use Comparable when there is one logical "natural" order (e.g. numbers). Use Comparator when you need multiple orderings or cannot modify the class.

**Follow-up 1:** How would you sort a list of employees by salary using a Comparator?

**Follow-up 2:** What happens if compareTo returns 0?

**✅ Strong signals:**
- Provides lambda example; knows Collections.sort() accepts Comparator; aware of contract

**⚠️ Weak signals:**
- Only knows Collections.sort; cannot write a lambda Comparator

---

<!-- meta group:exceptions complexity:2 -->
**Q10. What is the difference between checked and unchecked exceptions?**

**Model Answer:** Checked exceptions extend Exception (not RuntimeException) and must be declared in the method signature with `throws` or caught. Unchecked extend RuntimeException — no forced handling. Examples: IOException (checked), NullPointerException (unchecked). Use checked for recoverable conditions, unchecked for programming errors.

**Follow-up 1:** Should you catch Exception or specific exceptions?

**Follow-up 2:** What is try-with-resources and when should you use it?

**✅ Strong signals:**
- Knows hierarchy; uses try-with-resources for AutoCloseable; catches specific types

**⚠️ Weak signals:**
- Catches Exception everywhere; does not know try-with-resources

---

<!-- meta group:exceptions complexity:2 -->
**Q11. Explain checked vs unchecked exceptions in Java. When should you use each?**

**Model Answer:** Checked exceptions extend `Exception` (but not `RuntimeException`) and must be either caught or declared in the method signature with `throws`. They represent recoverable conditions the caller should handle, such as `IOException` or `SQLException`. Unchecked exceptions extend `RuntimeException` and signal programming errors — things like `NullPointerException`, `IllegalArgumentException`, or `ArrayIndexOutOfBoundsException`. The rule of thumb is: use checked exceptions when the caller can reasonably recover from the failure; use unchecked exceptions for coding mistakes or unrecoverable states. Over-using checked exceptions pollutes method signatures and can force callers to swallow exceptions they cannot actually handle.

**Follow-up 1:** What is the difference between `throw` and `throws` in Java?

**Follow-up 2:** What is the `finally` block used for, and does it always execute?

**✅ Strong signals:**
- Correctly identifies the class hierarchy (`Exception` → `RuntimeException`)
- Provides real examples of each category
- Explains *when to use each* rather than just *what they are*
- Aware of `finally` executing even after `return`

**⚠️ Weak signals:**
- Cannot name a single checked exception
- Believes catching `Exception` broadly is fine
- Unaware that `finally` may not execute in JVM crash or `System.exit()`
- Cannot explain `throws` in a method signature

---

<!-- meta group:generics complexity:3 -->
**Q12. Explain the difference between `<? extends T>` and `<? super T>` in Java generics. When would you use each?**

**Model Answer:** `<? extends T>` (upper-bounded wildcard) means "some unknown type that is T or a subtype of T." It is used when you want to *read* from a generic structure — you can safely read items as `T`. `<? super T>` (lower-bounded wildcard) means "some unknown type that is T or a supertype of T." It is used when you want to *write* into a generic structure — you can safely add items of type `T`. The mnemonic is **PECS: Producer Extends, Consumer Super**. For example, `List<? extends Number>` lets you read numbers from any numeric list; `List<? super Integer>` lets you add integers to a list of integers or any supertype.

**Follow-up 1:** Why can you not add elements to a `List<? extends Number>`?

**Follow-up 2:** What is type erasure in Java generics?

**✅ Strong signals:**
- Correctly states PECS or the equivalent concept
- Explains *why* extends is read-only (compiler doesn't know the exact subtype)
- Explains *why* super is write-friendly
- Mentions type erasure

**⚠️ Weak signals:**
- Confuses `extends` and `super` wildcard semantics
- Cannot provide a usage example
- Has never used generics beyond `List<String>`
- Unaware of type erasure

---

### 2.2 Frameworks & Spring

> **Obligation:** Mandatory | **Expected Proficiency:** Average (4) | **Time Budget:** 7 min

---

<!-- meta group:di complexity:2 -->
**Q1. What is Inversion of Control (IoC) and Dependency Injection (DI)? How does Spring implement them?**

**Model Answer:** Inversion of Control means that the framework controls the lifecycle and wiring of objects instead of your application code manually creating and connecting objects. Dependency Injection is the specific mechanism Spring uses: instead of a class instantiating its dependencies with `new`, they are *injected* — provided from outside, typically by the Spring IoC container. Spring achieves this through the `ApplicationContext`, which reads configuration (annotations like `@Component`, `@Service`, `@Autowired`, or XML), creates beans, and injects them where needed. This decouples components, makes them easier to test (you can inject mocks), and centralizes configuration.

**Follow-up 1:** What are the three types of dependency injection in Spring (constructor, setter, field)?

**Follow-up 2:** What is a Spring bean scope? Name at least two scopes.

**✅ Strong signals:**
- Clearly separates IoC (principle) from DI (mechanism)
- Explains testability benefit of DI
- Knows `@Component`, `@Autowired` annotations
- Mentions `ApplicationContext` or `BeanFactory`

**⚠️ Weak signals:**
- Uses DI and IoC interchangeably without distinction
- Cannot explain why DI aids testing
- Only knows field injection and doesn't know constructor injection is preferred
- Never heard of bean scopes

---

<!-- meta group:di complexity:2 -->
**Q2. What is the difference between @Component, @Service, @Repository, and @Controller?**

**Model Answer:** All are specializations of @Component (mark beans for component scanning). @Service marks business logic; @Repository marks data access layer (also adds exception translation); @Controller marks MVC controllers. The semantic difference helps with code clarity and allows layer-specific behaviour like exception translation for @Repository.

**Follow-up 1:** What does component scanning mean and how do you enable it?

**Follow-up 2:** When would you use @Bean inside a @Configuration class instead of @Component?

**✅ Strong signals:**
- Knows all are @Component specializations; mentions exception translation for @Repository; knows @Bean for third-party classes

**⚠️ Weak signals:**
- Cannot distinguish; thinks they are entirely different mechanisms

---

<!-- meta group:di complexity:2 -->
**Q3. How do you configure a bean in Spring? Describe at least two ways.**

**Model Answer:** The most common modern approach is annotation-based: annotating a class with `@Component` (or stereotypes like `@Service`, `@Repository`, `@Controller`) causes Spring to detect and register it as a bean via component scanning (`@ComponentScan`). The second approach is Java-based configuration: a `@Configuration` class with `@Bean` methods, where the return value of each method becomes a Spring-managed bean — useful for third-party classes you cannot annotate. A third, older approach is XML configuration using `<bean>` elements in `applicationContext.xml`. `@Bean` methods in `@Configuration` classes offer the most explicit control and are preferred for infrastructure beans.

**Follow-up 1:** What is the difference between `@Component`, `@Service`, and `@Repository`?

**Follow-up 2:** What is `@Autowired` and when would you use `@Qualifier`?

**✅ Strong signals:**
- Knows at least two configuration approaches
- Understands stereotypes are semantic aliases for `@Component`
- Knows `@Repository` adds exception translation
- Explains `@Qualifier` for disambiguating multiple beans of the same type

**⚠️ Weak signals:**
- Only knows annotation scanning, unaware of `@Bean` / `@Configuration`
- Cannot explain difference between `@Service` and `@Component`
- Never encountered a situation requiring `@Qualifier`
- Thinks XML configuration is the current standard

---

<!-- meta group:spring-boot complexity:2 -->
**Q4. What are the main modules of the Spring Framework, and what is each used for?**

**Model Answer:** Spring is organized into modules. **Spring Core** provides the IoC container and DI foundation. **Spring MVC** handles web requests using the Model-View-Controller pattern and enables building REST APIs with `@RestController`. **Spring Data** simplifies database access, providing repository abstractions over JPA/Hibernate. **Spring Security** handles authentication and authorization. **Spring Boot** is a convention-over-configuration layer that auto-configures many of these modules and embeds a web server, making application startup far simpler. **Spring AOP** provides aspect-oriented programming for cross-cutting concerns like logging or transactions.

**Follow-up 1:** What is the difference between `@Controller` and `@RestController`?

**Follow-up 2:** What does `@SpringBootApplication` do?

**✅ Strong signals:**
- Names at least 4 modules with correct descriptions
- Distinguishes Spring Framework from Spring Boot
- Knows `@RestController` adds `@ResponseBody`
- Understands what `@SpringBootApplication` bundles

**⚠️ Weak signals:**
- Thinks "Spring" is a single thing, not a collection of modules
- Confuses Spring Boot with Spring Framework
- Cannot name Spring Security or Spring Data
- Has only used Spring Boot auto-configuration without understanding what it configures

---

<!-- meta group:spring-boot complexity:2 -->
**Q5. What does Spring Boot auto-configuration do?**

**Model Answer:** Auto-configuration attempts to automatically configure a Spring application based on the JARs on the classpath. If spring-web is present, it configures DispatcherServlet; if H2 is present, it configures an in-memory DataSource. It uses @ConditionalOn... annotations to apply configuration only when certain conditions are met. You can override defaults by providing your own beans.

**Follow-up 1:** How can you see what auto-configuration was applied in your app?

**Follow-up 2:** How do you exclude a specific auto-configuration?

**✅ Strong signals:**
- Explains classpath-driven conditions; knows --debug or actuator/conditions endpoint; uses exclude in @SpringBootApplication

**⚠️ Weak signals:**
- Thinks auto-config means "no configuration needed"; cannot explain how to override

---

<!-- meta group:rest complexity:2 -->
**Q6. What is the difference between @RequestParam and @PathVariable?**

**Model Answer:** @PathVariable extracts values from the URI path (`/users/{id}` → @PathVariable Long id). @RequestParam extracts values from the query string (`/users?page=2` → @RequestParam int page). Path variables are for resource identity; request params are for filtering/pagination/optional options.

**Follow-up 1:** How do you make a request parameter optional?

**Follow-up 2:** When would you use @RequestBody instead?

**✅ Strong signals:**
- Correct URI vs query distinction; knows required=false for optional; knows @RequestBody for POST JSON

**⚠️ Weak signals:**
- Confuses the two; cannot give a URL example

---

<!-- meta group:data complexity:2 -->
**Q7. What is the difference between JPA and Hibernate?**

**Model Answer:** JPA (Java Persistence API) is a *specification* — a set of interfaces and annotations defined by the Jakarta EE standard that describes how Java objects should be mapped to relational databases. Hibernate is the most popular *implementation* of that specification. You write your code against JPA interfaces (`EntityManager`, `@Entity`, `@Table`, `@Column`), and at runtime Hibernate (or another JPA provider like EclipseLink) does the actual work. This separation means you can theoretically swap Hibernate for another JPA provider. In practice, most Spring Data JPA applications use Hibernate as the default provider, and developers often use Hibernate-specific features on top of the JPA standard.

**Follow-up 1:** What is the difference between `persist()` and `merge()` in JPA?

**Follow-up 2:** What is the N+1 query problem in Hibernate, and how do you avoid it?

**✅ Strong signals:**
- Correctly identifies JPA as a spec and Hibernate as an implementation
- Can name JPA annotations (`@Entity`, `@Id`, `@Column`)
- Knows about the N+1 problem
- Understands `EntityManager` lifecycle basics

**⚠️ Weak signals:**
- Thinks JPA and Hibernate are synonyms
- Cannot explain the difference between a managed and detached entity
- Unaware of the N+1 problem
- Never written a `@Query` or JPQL query

---

<!-- meta group:data complexity:2 -->
**Q8. What is the difference between FetchType.LAZY and FetchType.EAGER in JPA?**

**Model Answer:** EAGER loads related entities immediately when the parent is loaded. LAZY defers loading until the association is accessed. Lazy is generally preferred for performance — you avoid loading data you do not need. EAGER can cause N+1 problems and over-fetching. Default: @OneToMany/@ManyToMany are LAZY; @ManyToOne/@OneToOne are EAGER.

**Follow-up 1:** What is the LazyInitializationException and when does it occur?

**Follow-up 2:** How do you solve the N+1 query problem?

**✅ Strong signals:**
- Knows defaults; explains LazyInitializationException (session closed); mentions JOIN FETCH or @EntityGraph

**⚠️ Weak signals:**
- Cannot explain N+1; always uses EAGER without justification

---

### 2.3 Data Storages

> **Obligation:** Mandatory | **Expected Proficiency:** Entry (3) | **Time Budget:** 8 min

---

<!-- meta group:relational complexity:1 -->
**Q1. What is ACID and why does it matter?**

**Model Answer:** ACID = Atomicity (all or nothing), Consistency (data stays valid), Isolation (concurrent transactions don't interfere), Durability (committed data survives crashes). ACID guarantees are provided by relational databases to ensure reliable transaction processing. Without ACID, concurrent writes can corrupt data or a crash can leave partial state.

**Follow-up 1:** Give an example of an atomicity failure in a bank transfer.

**Follow-up 2:** What isolation levels exist and what anomalies do they prevent?

**✅ Strong signals:**
- Clear definitions with examples; knows isolation levels (READ COMMITTED, SERIALIZABLE); explains dirty reads

**⚠️ Weak signals:**
- Memorised acronym but cannot explain anomalies

---

<!-- meta group:relational complexity:2 -->
**Q2. What are the different types of SQL JOINs?**

**Model Answer:** INNER JOIN — rows matching in both tables. LEFT JOIN — all rows from left, matching from right (NULL if no match). RIGHT JOIN — opposite of LEFT. FULL OUTER JOIN — all rows from both, NULLs where no match. CROSS JOIN — cartesian product. Most common in practice: INNER and LEFT.

**Follow-up 1:** When would a LEFT JOIN return different results than an INNER JOIN?

**Follow-up 2:** What is a self-join? Give an example.

**✅ Strong signals:**
- Correct visual mental model; gives practical LEFT JOIN example (find unmatched rows); knows self-join (employee/manager)

**⚠️ Weak signals:**
- Confuses LEFT and RIGHT; cannot say when results differ

---

<!-- meta group:relational complexity:2 -->
**Q3. Explain the difference between INNER JOIN, LEFT JOIN, and RIGHT JOIN with an example.**

**Model Answer:** An `INNER JOIN` returns only rows where there is a match in *both* tables. A `LEFT JOIN` (or LEFT OUTER JOIN) returns all rows from the left table plus matching rows from the right; if there is no match on the right side, the right columns are `NULL`. A `RIGHT JOIN` is the mirror: all rows from the right table plus any matches from the left. For example, given `customers` and `orders` tables: `INNER JOIN` gives only customers who have placed orders; `LEFT JOIN customers ... orders` gives all customers, including those with no orders (with `NULL` order data); `RIGHT JOIN` would give all orders including orphaned orders with no matching customer.

**Follow-up 1:** What is a FULL OUTER JOIN?

**Follow-up 2:** What is an index and why does it improve query performance?

**✅ Strong signals:**
- Explains NULL behavior for non-matching rows in outer joins
- Provides a concrete table/example scenario
- Knows about indexes and their role in query optimization
- Understands cardinality implications

**⚠️ Weak signals:**
- Cannot explain when rows are included or excluded
- Confuses LEFT and RIGHT join semantics
- Unaware that NULL is returned for non-matching side
- Never written a JOIN from scratch

---

<!-- meta group:relational complexity:2 -->
**Q4. Write a SQL query to find all customers who have placed more than 3 orders.**

**Model Answer:**
```sql
SELECT c.customer_id, c.name, COUNT(o.order_id) AS order_count
FROM customers c
INNER JOIN orders o ON c.customer_id = o.customer_id
GROUP BY c.customer_id, c.name
HAVING COUNT(o.order_id) > 3
ORDER BY order_count DESC;
```
Key points: `GROUP BY` aggregates rows per customer; `HAVING` filters *after* aggregation (unlike `WHERE` which filters rows before grouping); `COUNT` counts the number of orders per customer.

**Follow-up 1:** What is the difference between `WHERE` and `HAVING`?

**Follow-up 2:** How would you modify the query to include customers with zero orders?

**✅ Strong signals:**
- Uses `GROUP BY` + `HAVING` correctly
- Distinguishes `WHERE` (row-level filter) from `HAVING` (aggregate filter)
- Knows to use `LEFT JOIN` to include customers with zero orders
- Writes syntactically correct SQL without hints

**⚠️ Weak signals:**
- Tries to use `WHERE COUNT(...) > 3` — incorrect SQL
- Cannot construct the JOIN without assistance
- Confuses GROUP BY with ORDER BY
- Has never written an aggregation query

---

<!-- meta group:relational complexity:2 -->
**Q5. What is the difference between a primary key and a foreign key?**

**Model Answer:** A primary key uniquely identifies each row in a table; it must be unique and cannot be `NULL`. Every table should have exactly one primary key, though it may be composite (spanning multiple columns). A foreign key is a column (or columns) in one table that references the primary key of another table, enforcing referential integrity — you cannot insert a foreign key value that does not exist in the referenced table, and (depending on configuration) cannot delete a referenced row without handling dependent rows. Together they form the backbone of relational data modeling.

**Follow-up 1:** What is referential integrity and how do `ON DELETE CASCADE` and `ON DELETE RESTRICT` differ?

**Follow-up 2:** Can a table have multiple foreign keys?

**✅ Strong signals:**
- Correctly explains uniqueness + non-null constraint for PK
- Explains referential integrity enforcement by FK
- Knows `ON DELETE CASCADE` vs `RESTRICT`
- Can give a real entity-relationship example

**⚠️ Weak signals:**
- Confuses primary key with unique constraint
- Cannot explain what referential integrity means
- Does not know what happens on delete of a referenced row
- Has only used databases with ORM, never written DDL

---

<!-- meta group:relational complexity:2 -->
**Q6. What is an index in a database and when should you add one?**

**Model Answer:** An index is a data structure (often B-tree) that speeds up read queries on indexed columns at the cost of slower writes and extra storage. Add indexes on columns used in WHERE, JOIN ON, or ORDER BY clauses with high cardinality. Avoid over-indexing — each write must update all indexes on the table.

**Follow-up 1:** What is the difference between a clustered and non-clustered index?

**Follow-up 2:** What is a covering index?

**✅ Strong signals:**
- Explains trade-off; knows cardinality matters; explains clustered (determines physical order) vs non-clustered

**⚠️ Weak signals:**
- Thinks more indexes always help; cannot explain write overhead

---

<!-- meta group:nosql complexity:2 -->
**Q7. What is the difference between SQL and NoSQL databases? When would you choose each?**

**Model Answer:** SQL (relational) databases organize data into tables with a fixed schema, enforce ACID transactions, and use SQL for querying. They excel when data relationships are complex and consistency is critical (e.g., financial systems, ERP). NoSQL databases (document stores like MongoDB, key-value stores like Redis, column-family stores like Cassandra) offer flexible schemas, horizontal scalability, and often higher write throughput at the cost of weaker consistency guarantees. Choose SQL when you have structured relational data with complex queries and need strong consistency. Choose NoSQL when you need to store large volumes of varied/semi-structured data, require high scalability, or have access patterns that map well to key-value or document models.

**Follow-up 1:** What does ACID stand for, and why does it matter?

**Follow-up 2:** What is Redis typically used for?

**✅ Strong signals:**
- Knows ACID and why it matters
- Names real NoSQL database examples with their category
- Provides concrete use-case rationale for choosing each
- Mentions trade-offs (consistency vs availability vs partition tolerance)

**⚠️ Weak signals:**
- Says "NoSQL is faster" without any nuance
- Cannot name a single NoSQL database
- Does not know what ACID stands for
- Has never used any database other than one ORM layer

---

<!-- meta group:nosql complexity:2 -->
**Q8. When would you choose a NoSQL database over a relational database?**

**Model Answer:** Choose NoSQL when: data is document-oriented with flexible/varying schema (MongoDB); you need extreme horizontal scalability (Cassandra); data is key-value and ultra-low latency matters (Redis); graph relationships are the primary query pattern (Neo4j). Use RDBMS when strong consistency, complex queries, and ACID transactions are required.

**Follow-up 1:** What does "eventual consistency" mean?

**Follow-up 2:** What type of NoSQL would you use for a product catalogue? Why?

**✅ Strong signals:**
- Matches NoSQL type to use case; explains eventual consistency; does not say NoSQL is always better

**⚠️ Weak signals:**
- Thinks NoSQL is always faster; cannot name types

---

### 2.4 Software Architecture & Design

> **Obligation:** Mandatory | **Expected Proficiency:** Entry (3) | **Time Budget:** 5 min

---

<!-- meta group:oop complexity:2 -->
**Q1. Explain the four pillars of OOP: Encapsulation, Abstraction, Inheritance, and Polymorphism.**

**Model Answer:** **Encapsulation** bundles data and the methods that operate on it into a class, hiding internal state and exposing only a controlled interface (via getters/setters or public methods). **Abstraction** means exposing only relevant details and hiding complexity — interfaces and abstract classes are the primary tools. **Inheritance** allows a class to acquire fields and methods from a parent class, enabling code reuse and expressing "is-a" relationships. **Polymorphism** allows the same interface to refer to different underlying implementations: at runtime, a reference of type `Animal` can point to a `Dog` or `Cat`, and the correct overridden method is invoked.

**Follow-up 1:** What are the SOLID principles? Briefly describe the Single Responsibility Principle.

**Follow-up 2:** Give a Java example where polymorphism is used.

**✅ Strong signals:**
- Explains all four pillars with clarity and examples
- Can describe SRP and why it matters
- Writes or describes a polymorphism example in Java (e.g., method overriding via interface)
- Distinguishes overriding (runtime polymorphism) from overloading (compile-time)

**⚠️ Weak signals:**
- Can only recite definitions without examples
- Confuses abstraction with encapsulation
- Thinks inheritance is the most important pillar (over-reliance)
- Unaware of SOLID principles

---

<!-- meta group:principles complexity:2 -->
**Q2. Explain the SOLID principles. Which one do you find most useful day-to-day?**

**Model Answer:** S — Single Responsibility (class has one reason to change). O — Open/Closed (open for extension, closed for modification). L — Liskov Substitution (subtype can replace parent). I — Interface Segregation (no forced unused methods). D — Dependency Inversion (depend on abstractions). Most useful daily: SRP for keeping classes small; DIP for testability via dependency injection.

**Follow-up 1:** Give an example of an SRP violation.

**Follow-up 2:** How does DIP relate to dependency injection in Spring?

**✅ Strong signals:**
- Explains each with example; connects DIP to Spring DI; identifies realistic violations

**⚠️ Weak signals:**
- Memorised acronym only; cannot give an example of any violation

---

<!-- meta group:patterns complexity:2 -->
**Q3. Describe the Singleton design pattern. How do you implement it in Java, and what are its drawbacks?**

**Model Answer:** The Singleton pattern ensures that a class has only one instance and provides a global point of access to it. A classic thread-safe Java implementation uses a private constructor, a private static instance, and a synchronized or double-checked locking `getInstance()` method. A simpler approach is to use an `enum`, which Java guarantees to be a singleton by specification. Drawbacks include: it introduces global state (hard to test, violates single responsibility), makes unit testing difficult because you cannot easily inject a mock, creates hidden dependencies, and can cause issues in multi-classloader environments. Spring's singleton bean scope is a preferred alternative in application code.

**Follow-up 1:** How does enum-based Singleton prevent issues with serialization and reflection?

**Follow-up 2:** Name two other GoF design patterns and briefly describe them.

**✅ Strong signals:**
- Describes a correct thread-safe implementation
- Mentions `enum` as the safest approach
- Articulates testability as a key drawback
- Can name two additional patterns (Builder, Factory, Observer, Strategy, etc.)

**⚠️ Weak signals:**
- Provides a non-thread-safe implementation without noting the issue
- Cannot name any other GoF pattern
- Does not mention testability concerns
- Thinks Singleton is always a good choice

---

<!-- meta group:patterns complexity:2 -->
**Q4. What is the Builder design pattern, and when is it useful?**

**Model Answer:** The Builder pattern separates the construction of a complex object from its representation, allowing the same construction process to produce different results. It is useful when a class has many optional constructor parameters — instead of a long constructor with many nulls or multiple telescoping constructors, you use a fluent builder: `new Person.Builder("John").age(30).email("john@example.com").build()`. This improves readability, makes it clear which fields are set, and allows the final object to be immutable. Lombok's `@Builder` annotation auto-generates this pattern, and many Java libraries (e.g., `StringBuilder`, `HttpClient.Builder`) use it extensively.

**Follow-up 1:** How is Builder different from the Factory pattern?

**Follow-up 2:** How would you handle validation (e.g., required fields) in a Builder?

**✅ Strong signals:**
- Gives a fluent API example
- Connects Builder to immutable objects
- Knows Lombok `@Builder`
- Explains the "telescoping constructor" problem it solves

**⚠️ Weak signals:**
- Cannot show or describe a builder API
- Confuses Builder with Factory
- Unaware of Lombok or any builder library
- Cannot explain when to choose Builder vs plain constructor

---

<!-- meta group:patterns complexity:2 -->
**Q5. What is the difference between a layered architecture and a monolith?**

**Model Answer:** A monolith is a deployment unit — one application with all code together. Layered architecture is a design pattern within any deployment unit, separating concerns into layers: presentation, business logic, data access. A monolith can use layered architecture. The opposite of a monolith is microservices (separate deployable services). Layered architecture improves maintainability inside a collocated codebase.

**Follow-up 1:** What are the trade-offs of a monolith vs microservices for a startup?

**Follow-up 2:** Where does Spring Boot naturally enforce layered architecture?

**✅ Strong signals:**
- Distinguishes architecture pattern from deployment; explains startup trade-off; mentions @Controller/@Service/@Repository layers

**⚠️ Weak signals:**
- Thinks monolith means "bad" or "no architecture"

---

<!-- meta group:patterns complexity:2 -->
**Q6. What design patterns have you used in practice? Describe one in detail.**

**Model Answer:** Common beginner patterns: Singleton (one instance), Factory (create objects without specifying exact class), Builder (construct complex objects step by step), Observer (event/listener pattern), Strategy (swap algorithm at runtime). Example — Builder: used when constructing an object requires many optional parameters (e.g. HttpRequest.Builder), avoiding telescoping constructors.

**Follow-up 1:** How is the Singleton pattern implemented in a thread-safe way in Java?

**Follow-up 2:** How does Spring use the Factory pattern?

**✅ Strong signals:**
- Gives concrete example from own work; explains why they chose it; knows Spring factory (ApplicationContext)

**⚠️ Weak signals:**
- Names patterns without explaining them; cannot relate to Spring or real code

---

### 2.5 Testing

> **Obligation:** Mandatory | **Expected Proficiency:** Entry (3) | **Time Budget:** 5 min

---

<!-- meta group:unit complexity:1 -->
**Q1. What is the difference between a unit test and an integration test?**

**Model Answer:** Unit test — tests a single class/method in isolation, with dependencies mocked. Fast, no I/O, no Spring context. Integration test — tests interaction between multiple components (e.g. controller → service → repository → actual DB). Slower, requires more setup. Use unit tests to cover logic branches; integration tests to verify component wiring.

**Follow-up 1:** What is a test double and what are the different kinds (mock, stub, spy)?

**Follow-up 2:** What ratio of unit to integration tests do you aim for?

**✅ Strong signals:**
- Clear isolation vs interaction distinction; defines mocks vs stubs; mentions test pyramid

**⚠️ Weak signals:**
- Only writes integration tests; does not know what mocking is

---

<!-- meta group:unit complexity:2 -->
**Q2. What is a unit test? How does it differ from an integration test?**

**Model Answer:** A unit test verifies the behavior of a single, isolated unit of code — typically a class or method — in isolation from its dependencies (databases, external services, other classes). Dependencies are replaced with mocks or stubs. Unit tests are fast, deterministic, and should not require any external infrastructure. An integration test verifies that multiple components work correctly together — for example, testing a Spring controller together with a service and a real (or in-memory) database. Integration tests are slower, more complex to set up, but catch problems that unit tests cannot (e.g., incorrect SQL queries, misconfigured beans).

**Follow-up 1:** What is the difference between a mock and a stub?

**Follow-up 2:** What does the `@Test` annotation do in JUnit 5?

**✅ Strong signals:**
- Correctly distinguishes unit from integration tests (isolation is the key)
- Knows mocks isolate the unit under test
- Explains `@Test`, knows JUnit 5 vs JUnit 4 differences
- Understands why fast unit tests are valuable in CI/CD

**⚠️ Weak signals:**
- Cannot explain what "isolation" means in testing context
- Confuses unit test with any automated test
- Has never written a test with a mock
- Does not know JUnit by name

---

<!-- meta group:unit complexity:2 -->
**Q3. Using JUnit and Mockito, write a unit test for a `calculateDiscount(double price, int loyaltyYears)` method that returns 10% off for 1+ year and 20% off for 3+ years.**

**Model Answer:**
```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class DiscountServiceTest {

    private final DiscountService discountService = new DiscountService();

    @Test
    void shouldReturnTenPercentDiscountForOneLoyaltyYear() {
        double result = discountService.calculateDiscount(100.0, 1);
        assertEquals(90.0, result, 0.001);
    }

    @Test
    void shouldReturnTwentyPercentDiscountForThreeLoyaltyYears() {
        double result = discountService.calculateDiscount(100.0, 3);
        assertEquals(80.0, result, 0.001);
    }

    @Test
    void shouldReturnFullPriceForZeroLoyaltyYears() {
        double result = discountService.calculateDiscount(100.0, 0);
        assertEquals(100.0, result, 0.001);
    }
}
```

**Follow-up 1:** Why do we pass a delta (`0.001`) to `assertEquals` when comparing doubles?

**Follow-up 2:** How would you mock a dependency (e.g., a `PricingRepository`) using Mockito?

**✅ Strong signals:**
- Writes multiple test cases covering all branches
- Uses descriptive test method names
- Knows `assertEquals` with delta for floating-point
- Can describe `@Mock`, `@InjectMocks`, and `Mockito.when(...).thenReturn(...)`

**⚠️ Weak signals:**
- Writes only one test case (happy path)
- Uses a single assertion for all branches
- Cannot explain floating-point precision issues
- Has never used Mockito

---

<!-- meta group:unit complexity:2 -->
**Q4. How do you write a unit test with Mockito?**

**Model Answer:** Use @Mock to create a mock dependency and @InjectMocks for the class under test. Use when(...).thenReturn(...) to stub behaviour and verify(...) to assert interactions. Example: mock a UserRepository, stub findById, call UserService.getUser(), verify result. Add @ExtendWith(MockitoExtension.class) to enable Mockito in JUnit 5.

**Follow-up 1:** What is the difference between Mockito.when() and doReturn()?

**Follow-up 2:** When would you use @Spy instead of @Mock?

**✅ Strong signals:**
- Writes correct example; knows verify; distinguishes @Mock vs @Spy (spy wraps real object)

**⚠️ Weak signals:**
- Cannot write basic when/thenReturn; confuses JUnit 4 vs 5 annotations

---

<!-- meta group:unit complexity:2 -->
**Q5. When should you write unit tests? Describe a real scenario where a unit test would have caught a bug.**

**Model Answer:** Unit tests should be written for any non-trivial business logic: calculations, validations, data transformations, conditional branching. A concrete scenario: a pricing service applies a promotional discount only on weekends. Without a unit test, a developer modifies the date-check condition and accidentally reverses the logic, giving the discount every day except weekends. A unit test with mocked `LocalDate` values for a Saturday, a Sunday, and a Monday would immediately catch this regression in CI before it reaches production.

**Follow-up 1:** What is TDD (Test-Driven Development), and what are its benefits?

**Follow-up 2:** What percentage of code coverage is "enough"?

**✅ Strong signals:**
- Gives a concrete, plausible scenario
- Understands regression prevention as the primary value
- Can describe TDD cycle (Red → Green → Refactor)
- Gives a nuanced answer about coverage (100% is not always the goal)

**⚠️ Weak signals:**
- Says "tests are for QA, not developers"
- Cannot describe a specific scenario
- Thinks 100% coverage guarantees no bugs
- Has never practiced TDD or written a test proactively

---

<!-- meta group:design complexity:2 -->
**Q6. What is the test pyramid and why does it matter?**

**Model Answer:** The test pyramid (Mike Cohn) suggests: many fast unit tests at the base, fewer integration tests in the middle, fewest UI/end-to-end tests at the top. Higher tests are slower and more fragile. Inverting the pyramid (few unit, many E2E) leads to slow feedback loops and flaky test suites. Aim for fast local confidence via unit tests and validate integration at key boundaries.

**Follow-up 1:** What is an anti-pattern called the "ice cream cone" and why is it bad?

**Follow-up 2:** Where do Spring slice tests (@WebMvcTest, @DataJpaTest) fit in the pyramid?

**✅ Strong signals:**
- Explains cost/speed trade-off; identifies ice cream cone anti-pattern; places slice tests at integration level

**⚠️ Weak signals:**
- Does not know the pyramid; writes only one type of test

---

### 2.6 Modern VCS (Git)

> **Obligation:** Mandatory | **Expected Proficiency:** Entry (3) | **Time Budget:** 5 min

---

<!-- meta group:git-basics complexity:1 -->
**Q1. Walk me through your typical daily Git workflow on a team project.**

**Model Answer:** A typical workflow: `git pull` (or `git fetch` + `git merge`/`git rebase`) to sync the local branch with the latest remote changes; create a feature branch with `git checkout -b feature/my-feature` to isolate work; make changes, stage with `git add`, commit with `git commit -m "descriptive message"`; when ready, push the branch with `git push origin feature/my-feature` and open a pull/merge request for code review; after review and approval, the branch is merged and the feature branch is deleted.

**Follow-up 1:** What is the difference between `git merge` and `git rebase`?

**Follow-up 2:** What does `git stash` do and when would you use it?

**✅ Strong signals:**
- Describes branching as part of daily workflow (not committing directly to main)
- Mentions pull request / code review process
- Understands merge vs rebase trade-offs (linear history vs preserved merge commits)
- Knows `git stash` for temporarily shelving changes

**⚠️ Weak signals:**
- Commits everything directly to `main`/`master`
- Cannot describe a branching strategy
- Never used `git stash`
- Confuses `git fetch` and `git pull`

---

<!-- meta group:git-basics complexity:1 -->
**Q2. What is the difference between `git fetch` and `git pull`?**

**Model Answer:** `git fetch` downloads commits, files, and refs from the remote repository into the local repository but does *not* merge them into any local branch. It updates the remote-tracking branches (e.g., `origin/main`) so you can see what changed remotely without affecting your working files. `git pull` is essentially `git fetch` followed by `git merge` (or `git rebase` if configured). This means `git pull` immediately updates your current branch. The safer habit is to `git fetch` first, inspect the incoming changes, and then merge or rebase intentionally — especially in shared branches where force-pushes could cause issues.

**Follow-up 1:** What is a remote-tracking branch and how does it differ from a local branch?

**Follow-up 2:** How do you resolve a merge conflict in Git?

**✅ Strong signals:**
- Correctly identifies fetch as non-destructive
- Explains that pull = fetch + merge
- Can describe merge conflict resolution steps
- Prefers fetching first as a best practice

**⚠️ Weak signals:**
- Thinks fetch and pull are the same
- Has never seen or resolved a merge conflict
- Cannot explain remote-tracking branches
- Does not know what `origin` refers to

---

<!-- meta group:git-basics complexity:1 -->
**Q3. What is a Git branch, and how does branching support team development?**

**Model Answer:** A Git branch is a lightweight, movable pointer to a commit — it lets you diverge from the main line of development to work on a feature, bug fix, or experiment without affecting the stable codebase. Branching supports team development by allowing multiple developers to work in parallel without stepping on each other's changes. Common branch strategies include Git Flow (feature/develop/release/hotfix branches), GitHub Flow (short-lived feature branches off main), and trunk-based development. Branches enable code reviews via pull requests, protect the main branch from unstable code, and make rollback straightforward.

**Follow-up 1:** What is the purpose of a `hotfix` branch in Git Flow?

**Follow-up 2:** How do you delete a remote branch?

**✅ Strong signals:**
- Explains branch as a pointer to a commit (not a copy of the repo)
- Connects branching to parallel team workflows and PRs
- Knows at least one branching strategy by name
- Knows `git push origin --delete branch-name`

**⚠️ Weak signals:**
- Thinks a branch is a full copy of the repository
- Has only worked alone and never collaborated on a shared repo
- Cannot name a branching strategy
- Unaware of protected branches or PR workflows

---

<!-- meta group:git-basics complexity:1 -->
**Q4. What is the difference between git merge and git rebase?**

**Model Answer:** `git merge` creates a merge commit that combines two branches, preserving history. `git rebase` moves commits from one branch onto another, rewriting history for a linear log. Merge is safe for shared branches; rebase is useful for cleaning up local feature branch history before merging. Golden rule: never rebase public/shared branches.

**Follow-up 1:** What is a fast-forward merge?

**Follow-up 2:** What is an interactive rebase and when do you use it?

**✅ Strong signals:**
- Explains history difference; knows golden rule; uses interactive rebase to squash/reword

**⚠️ Weak signals:**
- Thinks rebase replaces merge; cannot explain interactive rebase

---

<!-- meta group:workflows complexity:2 -->
**Q5. Explain the Git Flow branching strategy. What are its trade-offs?**

**Model Answer:** Git Flow uses: main (production), develop (integration), feature/*, release/*, hotfix/* branches. Features branch from develop, merge back to develop. Releases branch from develop, merge to both main and develop. Hotfixes branch from main. Trade-offs: structured but complex for CI/CD. Trunk-based development is simpler for teams with good CI.

**Follow-up 1:** When would you prefer trunk-based development over Git Flow?

**Follow-up 2:** How do you handle a hotfix in Git Flow?

**✅ Strong signals:**
- Knows all branch types; compares to trunk-based; explains hotfix process

**⚠️ Weak signals:**
- Only knows feature branches; cannot explain release or hotfix flow

---

<!-- meta group:collaboration complexity:2 -->
**Q6. You used AI to generate a commit message from a diff. What makes an AI-generated commit message risky and how do you validate it?**

**Model Answer:** AI may summarise what changed but not why, miss important context (breaking changes, ticket references), use vague language ("fix bug", "update file"), or omit relevant scope. Validate by: checking message accurately describes the intent (not just the diff); ensuring it follows team conventions (e.g., Conventional Commits); adding ticket/issue references; reviewing that it does not omit side effects or breaking changes.

**Follow-up 1:** What makes a good commit message according to Conventional Commits?

**Follow-up 2:** How would you review a PR where all commit messages were AI-generated?

**✅ Strong signals:**
- Distinguishes what vs why; knows Conventional Commits; checks for breaking change annotations

**⚠️ Weak signals:**
- Accepts AI message verbatim; does not know commit conventions

---

### 2.7 API Design *(Optional — include if time allows)*

> **Obligation:** Optional | **Expected Proficiency:** Entry (3) | **Time Budget:** ~5 min

---

<!-- meta group:rest-basics complexity:1 -->
**Q1. What are the HTTP methods and which are idempotent?**

**Model Answer:** GET (read, safe+idempotent), POST (create, neither), PUT (replace, idempotent), PATCH (partial update, not strictly), DELETE (remove, idempotent), HEAD (headers only), OPTIONS (capabilities). Idempotent = same request repeated has same effect. Safe = no side effects.

**Follow-up 1:** What HTTP status codes would you return for create, not found, and server error?

**Follow-up 2:** When would you use PATCH over PUT?

**✅ Strong signals:**
- Knows idempotency definition; correct status codes (201, 404, 500); explains PUT vs PATCH (full vs partial)

**⚠️ Weak signals:**
- Cannot explain idempotency; uses POST for everything

---

<!-- meta group:rest-basics complexity:1 -->
**Q2. What is the difference between HTTP and HTTPS? Why does it matter for APIs?**

**Model Answer:** HTTP (HyperText Transfer Protocol) transmits data in plain text, making it vulnerable to interception (man-in-the-middle attacks). HTTPS adds TLS (Transport Layer Security) encryption on top of HTTP, ensuring that data exchanged between client and server is encrypted, the server's identity is verified via a certificate, and data integrity is maintained. For APIs, HTTPS is mandatory for any API that handles authentication tokens, personal data, or financial information. Using HTTP for such APIs exposes credentials and data to any network observer.

**Follow-up 1:** What is the role of an SSL/TLS certificate in HTTPS?

**Follow-up 2:** What HTTP status codes do you know and what do they represent?

**✅ Strong signals:**
- Correctly explains TLS/SSL encryption
- Knows key HTTP status codes (200, 201, 400, 401, 403, 404, 500)
- Understands certificate-based server authentication
- Aware that HTTPS is a baseline security requirement

**⚠️ Weak signals:**
- Thinks HTTPS is "optional extra security"
- Cannot name common HTTP status codes
- Unaware of what a TLS certificate does
- Has never configured HTTPS in any project

---

<!-- meta group:rest-basics complexity:2 -->
**Q3. How do you design RESTful resource URLs?**

**Model Answer:** Use nouns for resources (not verbs): `/users`, `/orders/{id}`. Use plural nouns. Use path hierarchy for relationships: `/users/{id}/orders`. Use HTTP methods for operations (GET=read, POST=create, PUT/PATCH=update, DELETE=remove). Avoid `/getUser` or `/createOrder` — the method conveys the action. Keep URLs lowercase with hyphens not underscores.

**Follow-up 1:** How would you represent creating an order for a specific user?

**Follow-up 2:** How do you handle actions that don't map neatly to CRUD (e.g., "publish an article")?

**✅ Strong signals:**
- Nouns not verbs; nesting for sub-resources; handles non-CRUD (POST /articles/{id}/publish)

**⚠️ Weak signals:**
- Uses verb-based URLs; cannot model sub-resources

---

<!-- meta group:rest-basics complexity:2 -->
**Q4. What is REST? What are its key constraints?**

**Model Answer:** REST (Representational State Transfer) is an architectural style for distributed hypermedia systems, not a protocol. Its key constraints are: **Statelessness** (each request contains all information needed; server stores no session state); **Client-Server** separation (client and server are independent); **Uniform Interface** (consistent resource identification via URIs, HTTP methods — GET, POST, PUT, DELETE — and standard representations like JSON/XML); **Cacheability** (responses should indicate whether they are cacheable); **Layered System** (client doesn't know if it talks to the actual server or a proxy). REST APIs use HTTP verbs semantically: GET for reading, POST for creating, PUT/PATCH for updating, DELETE for deleting.

**Follow-up 1:** What is the difference between PUT and PATCH?

**Follow-up 2:** How would you design a REST endpoint to get all orders for a customer?

**✅ Strong signals:**
- Lists statelessness as the most important constraint
- Correctly maps HTTP verbs to CRUD operations
- Explains PUT (full replace) vs PATCH (partial update)
- Designs a sensible URI: `GET /customers/{id}/orders`

**⚠️ Weak signals:**
- Thinks REST is a protocol (it is an architectural style)
- Cannot explain statelessness
- Conflates REST with HTTP
- Cannot design even a basic URI structure

---

### 2.8 Software Development Processes *(Optional — include if time allows)*

> **Obligation:** Optional | **Expected Proficiency:** Entry (3) | **Time Budget:** ~5 min

---

<!-- meta group:agile complexity:1 -->
**Q1. What are the main phases of the Software Development Lifecycle (SDLC)?**

**Model Answer:** The classic SDLC phases are: **Requirements gathering** (understanding what to build and why); **System design** (architecture, data models, API contracts); **Implementation** (writing code); **Testing** (unit, integration, UAT); **Deployment** (releasing to production); **Maintenance** (bug fixes, enhancements, monitoring). Modern Agile iterations compress these phases into short sprints where all phases occur repeatedly, rather than once sequentially as in Waterfall. Understanding the full lifecycle helps developers appreciate that writing code is only one part of delivering working software.

**Follow-up 1:** What is the difference between Agile and Waterfall methodologies?

**Follow-up 2:** What is a sprint in Scrum, and what events happen within it?

**✅ Strong signals:**
- Names all six phases correctly
- Explains the difference between Waterfall and Agile
- Knows sprint events (planning, daily standup, review, retrospective)
- Understands their own role within the broader delivery cycle

**⚠️ Weak signals:**
- Can only name coding and testing as SDLC phases
- Has never worked in an Agile/Scrum environment
- Unaware of sprint ceremonies
- Thinks SDLC only applies to "enterprise" projects

---

<!-- meta group:agile complexity:1 -->
**Q2. What are the core Scrum ceremonies and what is the purpose of each?**

**Model Answer:** Sprint Planning (agree what to deliver); Daily Standup (sync on progress/blockers); Sprint Review (demo to stakeholders); Sprint Retrospective (improve process). Backlog Refinement is often added. Sprints are fixed time-boxes (1-4 weeks). The Scrum Master removes impediments; the Product Owner prioritises the backlog.

**Follow-up 1:** What is the Definition of Done and why is it important?

**Follow-up 2:** What is velocity and how is it used in sprint planning?

**✅ Strong signals:**
- Knows all ceremonies and their purpose; can explain Definition of Done; discusses velocity

**⚠️ Weak signals:**
- Only knows standup; confuses Scrum with general Agile

---

<!-- meta group:quality complexity:2 -->
**Q3. What is CI/CD? Why is it valuable for a development team?**

**Model Answer:** CI (Continuous Integration) is the practice of frequently merging developer changes into a shared branch and automatically running builds and tests to detect integration issues early. CD (Continuous Delivery or Deployment) extends CI by automatically deploying validated code to staging (Delivery) or even production (Deployment). The value: bugs are detected close to their introduction (cheapest to fix); teams get fast feedback; manual release processes are replaced with reliable automated pipelines; and software is always in a deployable state. Common CI/CD tools include GitHub Actions, Jenkins, GitLab CI, and Azure DevOps.

**Follow-up 1:** What is the difference between Continuous Delivery and Continuous Deployment?

**Follow-up 2:** What would you put in a CI pipeline for a Java Spring Boot project?

**✅ Strong signals:**
- Correctly separates CI from CD
- Distinguishes Delivery (human approval gate) from Deployment (fully automated)
- Knows at least one CI/CD tool
- Suggests pipeline steps: compile → unit tests → integration tests → static analysis → package → deploy

**⚠️ Weak signals:**
- Thinks CI is just "pushing to Git"
- Cannot name any CI/CD tool
- Has never seen a pipeline configuration file
- Unaware that tests run automatically in CI

---

<!-- meta group:quality complexity:2 -->
**Q4. What is a code review? What do you look for when reviewing someone's code?**

**Model Answer:** Code review is a peer examination of code changes before merging. Look for: correctness (does it do what the ticket says?), edge cases and error handling, readability and naming, security issues (SQL injection, exposed secrets), test coverage, adherence to team conventions, and performance red flags (N+1 queries, unbounded loops). Avoid nitpicking style if a linter handles it.

**Follow-up 1:** How do you give critical feedback in a code review without being discouraging?

**Follow-up 2:** What should NOT be in a code review (i.e., should be automated)?

**✅ Strong signals:**
- Prioritises correctness; knows what to automate (formatting, lint); gives constructive feedback framing

**⚠️ Weak signals:**
- Only checks formatting; never approves without 100% understanding everything

---

### 2.9 AI Basics & Daily Tools *(Optional — include if time allows)*

> **Obligation:** Optional | **Expected Proficiency:** Awareness | **Time Budget:** 10 min

<!-- meta group:tooling-basics complexity:1 -->
**Q1. What AI coding tools have you used, and what kind of tasks do you use them for?**

**Model Answer:** Common tools: GitHub Copilot (code completion/generation), ChatGPT/Claude (explanation, debugging, writing boilerplate), Tabnine (code completion), Cursor (AI-native IDE). Useful for: generating boilerplate, explaining unfamiliar code, suggesting test cases, drafting commit messages, unblocking on syntax you have forgotten. Should not be used blindly for logic, security-sensitive code, or as a substitute for understanding.

**Follow-up 1:** Give an example of a task where you used an AI tool this week.

**Follow-up 2:** What is one thing you would NOT ask an AI tool to do? Why?

**✅ Strong signals:**
- Uses AI as a productivity aid, not a crutch
- Can give a specific concrete example
- Aware of limitations (may be wrong, stale knowledge)

**⚠️ Weak signals:**
- Has never used any AI tool in development
- Trusts AI output without review
- Cannot name any tool

<!-- meta group:tooling-basics complexity:2 -->
**Q2. How do you use GitHub Copilot or a similar tool when writing a method you are unsure how to implement?**

**Model Answer:** Start by writing a clear method signature and a descriptive comment explaining the intent. Copilot uses this context to suggest an implementation. Review the suggestion line by line — check logic, edge cases, and whether it handles nulls correctly. Run existing tests. If the suggestion is wrong, refine the comment or prompt. Never paste suggestions without reading them.

**Follow-up 1:** What context information makes Copilot suggestions more accurate?

**Follow-up 2:** Has Copilot ever suggested something that looked right but was subtly wrong?

**✅ Strong signals:**
- Writes intent-first (comment or clear name before implementation)
- Reviews all suggestions before using them
- Has a real example of a wrong suggestion they caught

**⚠️ Weak signals:**
- Accepts all suggestions without review
- Does not write comments/descriptive names before triggering suggestions

<!-- meta group:prompt-engineering complexity:1 -->
**Q3. How do you write a prompt to ask an AI to explain a confusing error message?**

**Model Answer:** Include: the full error message (not paraphrased), relevant stack trace lines, the code that triggered it, and context about what you were trying to do. Bad prompt: "Why am I getting a NullPointerException?" Good prompt: "I get a NullPointerException at line X. Here is the stack trace and the method. I think the issue is in [Y]. What is causing it and how do I fix it?"

**Follow-up 1:** What makes a prompt context-rich vs context-poor?

**Follow-up 2:** How do you verify the AI's explanation is actually correct?

**✅ Strong signals:**
- Includes full error + code + context in prompt
- Verifies explanation by reproducing/testing
- Does not blindly apply suggested fix without understanding

**⚠️ Weak signals:**
- Sends only the error message text
- Applies suggested fix without understanding why

<!-- meta group:prompt-engineering complexity:2 -->
**Q4. What information do you include in a prompt when asking AI to help you debug something?**

**Model Answer:** Effective debugging prompts include: what you expected vs what actually happened, the code section and its context, the full error or incorrect output, what you have already tried, and any relevant environment info (Java version, framework version). The more specific the problem statement, the more targeted the response. Avoid prompts like "fix my code" without context.

**Follow-up 1:** If the AI's first suggestion does not work, how do you refine your prompt?

**Follow-up 2:** How do you decide if the AI debugging suggestion actually fixed the root cause?

**✅ Strong signals:**
- Structures prompt with expected vs actual, what was tried
- Iterates on prompts based on AI responses
- Traces root cause, not just applies fix

**⚠️ Weak signals:**
- Sends entire codebase without narrowing down
- Stops after first suggestion even if it does not fully work

<!-- meta group:ai-risk complexity:2 -->
**Q5. What do you do before using AI-generated code in a pull request?**

**Model Answer:** Review the code line by line as if you wrote it — you are responsible for it regardless of origin. Check: does it handle edge cases and nulls? Are there any security issues (SQL injection, exposed credentials)? Does it follow team conventions? Are tests present and meaningful? Run the tests. If there are no tests, add them. Check that libraries used are approved and up to date.

**Follow-up 1:** What is one specific security risk you would check for in AI-generated code?

**Follow-up 2:** Would you tell your reviewer that code was AI-generated? Why?

**✅ Strong signals:**
- Treats AI code with same scrutiny as own code
- Names a specific security check (injection, secret leak)
- Believes in transparency about AI-generated code in reviews

**⚠️ Weak signals:**
- Submits AI code without reading it
- Does not run tests on AI-generated code

<!-- meta group:ai-risk complexity:3 -->
**Q6. Describe a situation where trusting AI output without review could cause a problem. How would you prevent it?**

**Model Answer:** Example: AI suggests a database query without parameterisation — leads to SQL injection. Or it generates a password hashing function using MD5 — insecure. Or it produces a date parsing logic that breaks for certain locales. Prevention: always code-review AI suggestions against security best practices, run full test suite, and use static analysis tools (SpotBugs, SonarQube) to catch common vulnerabilities.

**Follow-up 1:** What automated tools help catch AI-generated security issues?

**Follow-up 2:** How would you teach a new team member to safely use AI coding tools?

**✅ Strong signals:**
- Gives a concrete security or correctness failure scenario
- Mentions automated tools (static analysis, tests)
- Thinks about team-level norms, not just personal practice

**⚠️ Weak signals:**
- Cannot think of a scenario where AI could be wrong
- Relies only on manual review with no tooling

---

## PHASE 3 — PRACTICAL TASKS (10 min)

> **Interviewer note:** Choose one or both tasks depending on remaining time. Allow the candidate to write code in an editor/whiteboard. Focus on *approach* and *reasoning* as much as correctness.

---

### Task 1: Find All Duplicates in a List

**Task description (read to candidate):**
> "Write a Java method that takes a `List<Integer>` and returns a `List<Integer>` containing all values that appear more than once. The result should not contain duplicates. For example, given `[1, 2, 3, 2, 4, 3, 5]`, your method should return `[2, 3]`."

**Time:** 5 min | **Difficulty:** Easy

**Java model solution:**
```java
import java.util.*;
import java.util.stream.*;

public class DuplicateFinder {

    public static List<Integer> findDuplicates(List<Integer> numbers) {
        Set<Integer> seen = new HashSet<>();
        Set<Integer> duplicates = new LinkedHashSet<>();

        for (Integer number : numbers) {
            if (!seen.add(number)) {
                duplicates.add(number);
            }
        }

        return new ArrayList<>(duplicates);
    }

    // Alternative using Streams
    public static List<Integer> findDuplicatesStream(List<Integer> numbers) {
        return numbers.stream()
                .filter(n -> Collections.frequency(numbers, n) > 1)
                .distinct()
                .collect(Collectors.toList());
    }
}
```

**Evaluation criteria:**
- ✅ Chooses appropriate data structures (`Set` for O(1) lookup)
- ✅ Returns unique duplicates only (no repetition in result)
- ✅ Considers null handling or edge cases (empty list, no duplicates)
- ✅ Uses Streams or loops correctly
- ✅ Explains their approach before writing
- ⚠️ Uses O(n²) nested loops without consideration of performance
- ⚠️ Returns duplicates multiple times (e.g., `[2, 2, 3, 3]`)
- ⚠️ Does not compile mentally — syntax errors that reveal shallow Java familiarity

---

### Task 2: Write a Unit Test

**Task description (read to candidate):**
> "Given this method, write unit tests using JUnit 5 that adequately cover its behavior:
>
> ```java
> public String categorizeAge(int age) {
>     if (age < 0) throw new IllegalArgumentException("Age cannot be negative");
>     if (age < 18) return "Minor";
>     if (age < 65) return "Adult";
>     return "Senior";
> }
> ```"

**Time:** 5 min | **Difficulty:** Easy

**Java model solution:**
```java
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import static org.junit.jupiter.api.Assertions.*;

class AgeCategorizerTest {

    private final AgeCategorizer categorizer = new AgeCategorizer();

    @Test
    void shouldReturnMinorForAgeBelowEighteen() {
        assertEquals("Minor", categorizer.categorizeAge(10));
    }

    @Test
    void shouldReturnAdultForAgeEighteen() {
        assertEquals("Adult", categorizer.categorizeAge(18));
    }

    @Test
    void shouldReturnAdultForMiddleAge() {
        assertEquals("Adult", categorizer.categorizeAge(40));
    }

    @Test
    void shouldReturnSeniorForAgeSixtyFive() {
        assertEquals("Senior", categorizer.categorizeAge(65));
    }

    @Test
    void shouldThrowExceptionForNegativeAge() {
        assertThrows(IllegalArgumentException.class,
                () -> categorizer.categorizeAge(-1));
    }

    @ParameterizedTest
    @ValueSource(ints = {0, 1, 17})
    void shouldReturnMinorForAllMinorAges(int age) {
        assertEquals("Minor", categorizer.categorizeAge(age));
    }
}
```

**Evaluation criteria:**
- ✅ Tests all branches including the exception path
- ✅ Tests boundary values (0, 17, 18, 64, 65)
- ✅ Uses `assertThrows` for expected exceptions
- ✅ Writes descriptive test method names
- ✅ Knows `@ParameterizedTest` (bonus)
- ⚠️ Only tests the happy path
- ⚠️ Does not test the exception branch
- ⚠️ Uses generic method names like `test1()`, `test2()`
- ⚠️ Misses boundary values (only tests midpoints)

---

## PHASE 4 — BEHAVIORAL QUESTIONS (5 min)

> **Interviewer note:** Use STAR (Situation, Task, Action, Result) as a listening framework. Do not prompt the candidate to use it explicitly.

---

**Q1. Tell me about a time you made a mistake in your code that reached production or was caught in code review. What happened and what did you learn?**

**Good answer patterns:**
- Describes a specific, real incident with honest ownership
- Explains what caused the mistake (gap in understanding, lack of testing, unclear requirements)
- Describes concrete changes they made afterward (added tests, added validation, asked more questions)
- Shows growth mindset rather than defensiveness

**Weak answer patterns:**
- Claims they have never made a significant mistake ("I always review my code carefully")
- Blames unclear requirements or teammates exclusively
- Cannot recall any specific incident — suggests lack of reflection
- Minimizes the mistake without describing learning

---

**Q2. How do you handle working on something you don't fully understand yet?**

**Good answer patterns:**
- Describes a concrete strategy: reads documentation, breaks problem into smaller pieces, searches for examples, asks targeted questions after self-investigation
- Comfortable with ambiguity and describes it as normal for a developer
- Balances independence with knowing when to ask for help

**Weak answer patterns:**
- Immediately asks a colleague or manager without trying first
- Freezes and waits for clarity to arrive
- Describes anxiety or avoidance without productive coping strategies
- Gives vague answer ("I just figure it out")

---

**Q3. Describe a situation where you had to work closely with teammates who had a different approach or opinion from yours. How did you resolve it?**

**Good answer patterns:**
- Describes specific technical or process disagreement (e.g., naming conventions, architecture choice, testing approach)
- Listened to the other perspective with genuine openness
- Used objective criteria or data to guide the decision (performance benchmarks, team standards)
- Outcome was a team decision they could commit to even if they didn't win

**Weak answer patterns:**
- Always defers without expressing own opinion (low assertiveness)
- Always insists on their own way (low collaboration)
- Cannot recall a specific situation
- Resolves conflict by going to a manager rather than talking directly

---

**Q4. What have you done recently to improve as a developer outside of your job or studies?**

**Good answer patterns:**
- Names a specific resource: a book (e.g., Clean Code, Effective Java), online course, side project, open-source contribution, tech blog, conference/meetup
- Connects the learning to something practical they applied at work or in a project
- Shows consistent learning habit, not just "I sometimes read articles"

**Weak answer patterns:**
- Cannot name any resource or activity
- "I learn on the job" — without any supplementary self-directed learning
- Names something from over a year ago with nothing since
- Vague and generic ("I watch YouTube videos sometimes")

---

## PHASE 5 — WRAP-UP (3 min)

> **Interviewer note:** Reserve 2–3 minutes at the end for the candidate to ask their own questions. This signals respect, and the quality of questions often reveals motivation and intellectual curiosity. Do not skip this.

**Say to the candidate:**
> *"That's all my questions — thank you for your thoughtful answers. Now it's your turn: do you have any questions about the role, the team, or what working here looks like day to day?"*

### Questions strong Junior candidates typically ask:

1. *"What does the onboarding process look like for new engineers? How long before I'd be contributing to production code?"* — shows eagerness to contribute and self-awareness
2. *"How does the team handle code reviews? What does a typical pull request process look like?"* — signals interest in craft and learning
3. *"What does a typical sprint look like? How are tasks assigned to developers?"* — indicates Agile awareness and desire to understand team dynamics
4. *"What opportunities are there for mentoring or learning from more senior engineers?"* — signals growth mindset and humility
5. *"What tech stack is the team currently using, and is there any planned migration or new technology adoption?"* — technical curiosity and forward-thinking

### Closing the interview professionally:

> *"Thank you very much for your time today — I really enjoyed our conversation. We'll be in touch with next steps within [X business days]. You'll hear from [recruiter name / HR] about the outcome. Safe travels, and have a great rest of your day!"*

---

## PHASE 6 — ASSESSMENT TEMPLATE

> **Interviewer note:** Complete this form within 30 minutes of the interview while impressions are fresh. Be specific in the justification.

```
CANDIDATE: _______________  DATE: ___________  INTERVIEWER: _______________

TECHNICAL SCORES (1=Zero, 2=Basic, 3=Entry, 4=Average, 5=Good, 6=Expert)
┌─────────────────────────────────┬────────┬──────────┬───────────────────────┐
│ Area                            │ Score  │ Expected │ Notes                 │
├─────────────────────────────────┼────────┼──────────┼───────────────────────┤
│ Java Core                       │  /6    │ 4 (Avg)  │                       │
│ Frameworks & Spring             │  /6    │ 4 (Avg)  │                       │
│ Data Storages                   │  /6    │ 3 (Entry)│                       │
│ Architecture & Design           │  /6    │ 3 (Entry)│                       │
│ Testing                         │  /6    │ 3 (Entry)│                       │
│ Modern VCS                      │  /6    │ 3 (Entry)│                       │
│ API Design (optional)           │  /6    │ 3 (Entry)│                       │
│ SW Dev Processes (optional)     │  /6    │ 3 (Entry)│                       │
└─────────────────────────────────┴────────┴──────────┴───────────────────────┘
Technical Average: ___ / 6

SOFT SKILLS (1–5)
Communication:      ___ / 5
Problem-Solving:    ___ / 5
Culture Fit:        ___ / 5

OVERALL SCORE = (Technical avg/6 × 5 × 0.50) + (Problem-solving × 0.30) + (Communication × 0.10) + (Culture fit × 0.10)
             = ___

SENIORITY RECOMMENDATION: [ ] Hire as Junior  [ ] Hire as Associate  [ ] No Hire
HIRE DECISION: [ ] Hire  [ ] No Hire  [ ] On Hold

JUSTIFICATION:
_________________________________________________________________
_________________________________________________________________

RED FLAGS OBSERVED:
_________________________________________________________________

STRENGTHS:
_________________________________________________________________
```
