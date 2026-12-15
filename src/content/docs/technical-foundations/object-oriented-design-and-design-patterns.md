---
title: "Object-oriented design and design patterns"
description: "Model object responsibilities, SOLID principles, all 23 Gang of Four patterns, and their modern alternatives."
sidebar:
  order: 0
---

Build software around explicit responsibilities, contracts, relationships, and collaboration. This track deepens [Software construction and low-level design](/technical-foundations/software-construction-and-lld/), which covers the broader craft of implementation, testing, and maintainability.

## How to use this track

> **Study the underlying problem, not the class structure.** SEEK aims to teach engineers to recognize the underlying design problem rather than memorize a pattern's class structure. The Gang of Four (GoF) catalog describes recurring design problems in the context of its era. These are useful patterns, not universal rules; today's languages often express the same intent more simply. Use patterns when the tradeoffs help, and prefer a simpler solution when it suffices.

Start with the object-oriented fundamentals and SOLID principles. Learn the other principles as design heuristics. The 23 original GoF patterns have individual pages divided into their original creational (5), structural (7), and behavioral (11) categories. The applied topics bring these together through modeling, refactoring, and testing. Java sketches illustrate intent, not complete runnable programs; apply the ideas in a language you use.

Core topics establish foundations; Role-dependent and Advanced topics are useful when your domain or design needs them. You need not memorize every pattern or complete all resources.

## Topics

### Object-oriented programming fundamentals

| Topic | Focus | Depth / priority |
|---|---|---|
| [Classes, objects and object identity](/technical-foundations/object-oriented-design-and-design-patterns/classes-objects-and-object-identity/) | Identity determines whether references designate the same mutable entity. Confusing identity and equivalence breaks caches, sets and domain models. | Apply / Core |
| [Encapsulation and information hiding](/technical-foundations/object-oriented-design-and-design-patterns/encapsulation-and-information-hiding/) | Access modifiers alone do not prevent representation leaks. Protecting invariants lets a class change internally without breaking clients. | Implement / Core |
| [Abstraction and abstract classes](/technical-foundations/object-oriented-design-and-design-patterns/abstraction-and-abstract-classes/) | A useful abstraction describes what clients need, not every capability a concrete object has. Abstract classes can reduce duplication but couple subclasses to inherited implementation. | Apply / Core |
| [Inheritance and subtyping](/technical-foundations/object-oriented-design-and-design-patterns/inheritance-and-subtyping/) | A subclass can compile yet break client assumptions; reusable code is not sufficient reason to claim an is-a relationship. | Apply / Core |
| [Polymorphism and dynamic dispatch](/technical-foundations/object-oriented-design-and-design-patterns/polymorphism-and-dynamic-dispatch/) | It separates callers from concrete behavior without assuming all language features are dynamically dispatched. | Implement / Core |
| [Interfaces and behavioral contracts](/technical-foundations/object-oriented-design-and-design-patterns/interfaces-and-contracts/) | Matching signatures do not guarantee interchangeable implementations. Precise promises enable independent development and testing. | Apply / Core |
| [Association, aggregation and composition](/technical-foundations/object-oriented-design-and-design-patterns/association-aggregation-and-composition/) | Relationships clarify whether a part can exist independently, be shared or be destroyed with its owner. UML notation alone does not implement ownership. | Apply / Core |
| [Composition over inheritance](/technical-foundations/object-oriented-design-and-design-patterns/composition-over-inheritance/) | Composition supports independently changing policies, avoids subclass combinatorics, and keeps inherited assumptions out of clients; it introduces forwarding and object assembly. | Apply / Core |
| [Coupling and cohesion](/technical-foundations/object-oriented-design-and-design-patterns/coupling-and-cohesion/) | Good boundaries reduce change propagation. Low coupling is not zero dependency, and splitting a class into many chatty objects can worsen design. | Apply / Core |
| [Object lifecycle, mutability and immutability](/technical-foundations/object-oriented-design-and-design-patterns/object-lifecycle-mutability-and-immutability/) | Aliasing, unsafe publication and forgotten cleanup introduce bugs even in garbage-collected languages. | Implement / Core |

### SOLID principles

| Topic | Focus | Depth / priority |
|---|---|---|
| [Single Responsibility Principle (SRP)](/technical-foundations/object-oriented-design-and-design-patterns/single-responsibility-principle/) | Mixing business rules, storage and formatting makes unrelated changes collide. SRP does not mean each class must have only one method. | Apply / Core |
| [Open-Closed Principle (OCP)](/technical-foundations/object-oriented-design-and-design-patterns/open-closed-principle/) | Useful extension points reduce repeated regression risks; closing all code against hypothetical changes creates needless indirection. | Apply / Core |
| [Liskov Substitution Principle (LSP)](/technical-foundations/object-oriented-design-and-design-patterns/liskov-substitution-principle/) | A subtype that refuses an operation promised by the base class or changes an invariant can introduce failures even when the type checker accepts it. | Apply / Core |
| [Interface Segregation Principle (ISP)](/technical-foundations/object-oriented-design-and-design-patterns/interface-segregation-principle/) | Large interfaces propagate changes and induce fake implementations or unsupported methods. Split interfaces by client roles, not arbitrary method limits. | Apply / Core |
| [Dependency Inversion Principle (DIP)](/technical-foundations/object-oriented-design-and-design-patterns/dependency-inversion-principle/) | A stable policy can be tested and changed separately from database or network adapters. Dependency direction matters more than the number of interfaces. | Apply / Core |

### Other design principles

| Topic | Focus | Depth / priority |
|---|---|---|
| [DRY, KISS and YAGNI](/technical-foundations/object-oriented-design-and-design-patterns/dry-kiss-and-yagni/) | These principles counter speculative architecture and accidental duplication, but recurring code may represent different business rules. | Apply / Core |
| [Separation of concerns](/technical-foundations/object-oriented-design-and-design-patterns/separation-of-concerns/) | Separating domain behavior, UI, persistence and delivery can limit change propagation. Cross-cutting concerns still need explicit integration boundaries. | Apply / Core |
| [Law of Demeter](/technical-foundations/object-oriented-design-and-design-patterns/law-of-demeter/) | Deep navigation couples clients to representation and object structure. The guideline is not a ban on every chained call, especially fluent APIs or value transformations. | Defend / Role-dependent |
| [Tell, don't ask](/technical-foundations/object-oriented-design-and-design-patterns/tell-dont-ask/) | Locating state transitions with their invariants can reduce duplicate rules. Queries are still appropriate for views, reporting and pure computations. | Defend / Role-dependent |
| [Favor delegation over inheritance](/technical-foundations/object-oriented-design-and-design-patterns/favor-delegation-over-inheritance/) | It separates who owns the public contract from who implements the work, permitting runtime substitutions; forwarding can complicate identity or error behavior. | Defend / Role-dependent |
| [Dependency injection and inversion of control](/technical-foundations/object-oriented-design-and-design-patterns/dependency-injection-and-inversion-of-control/) | Explicit dependencies improve reuse and test seams. Containers are optional and can hide lifecycle or wiring errors if overused. | Implement / Core |
| [Design by contract](/technical-foundations/object-oriented-design-and-design-patterns/design-by-contract/) | Explicit contracts clarify correctness and substitution, enabling assertions, tests and controlled failure handling. They complement type checking. | Apply / Core |
| [GRASP principles](/technical-foundations/object-oriented-design-and-design-patterns/grasp-principles/) | GRASP complements SOLID and GoF patterns by starting with responsibility assignment, not a predetermined class diagram. | Defend / Role-dependent |

### Creational design patterns

| Topic | Focus | Depth / priority |
|---|---|---|
| [Factory Method](/technical-foundations/object-oriented-design-and-design-patterns/factory-method/) | A report exporter needs the same export lifecycle for PDF and CSV without constructing either formatter inside the lifecycle. | Implement / Core |
| [Abstract Factory](/technical-foundations/object-oriented-design-and-design-patterns/abstract-factory/) | A cross-platform interface must build buttons and menus with matching themes rather than mixing incompatible widgets. | Apply / Role-dependent |
| [Builder](/technical-foundations/object-oriented-design-and-design-patterns/builder/) | An HTTP request has optional headers and a body but must be validated before use. | Implement / Core |
| [Prototype](/technical-foundations/object-oriented-design-and-design-patterns/prototype/) | An editor creates customized shapes from preconfigured templates. | Apply / Role-dependent |
| [Singleton](/technical-foundations/object-oriented-design-and-design-patterns/singleton/) | A process-local registry needs one coordinator, but its state must not become an implicit dependency. | Apply / Role-dependent |

### Structural design patterns

| Topic | Focus | Depth / priority |
|---|---|---|
| [Adapter](/technical-foundations/object-oriented-design-and-design-patterns/adapter/) | A legacy temperature API reports Fahrenheit while application logic consumes Celsius. | Implement / Core |
| [Bridge](/technical-foundations/object-oriented-design-and-design-patterns/bridge/) | Alert types and delivery channels vary independently; avoid EmailCriticalAlert, SmsCriticalAlert and every combination. | Apply / Role-dependent |
| [Composite](/technical-foundations/object-oriented-design-and-design-patterns/composite/) | A file browser calculates directory size using the same operation on files and nested directories. | Implement / Core |
| [Decorator](/technical-foundations/object-oriented-design-and-design-patterns/decorator/) | A notifier should support logging and retry independently without creating subclasses for each combination. | Implement / Core |
| [Facade](/technical-foundations/object-oriented-design-and-design-patterns/facade/) | Checkout callers need to reserve stock, charge and confirm an order in a consistent workflow. | Implement / Core |
| [Flyweight](/technical-foundations/object-oriented-design-and-design-patterns/flyweight/) | Thousands of map markers reuse icon metadata while retaining separate coordinates. | Defend / Advanced |
| [Proxy](/technical-foundations/object-oriented-design-and-design-patterns/proxy/) | A report object is expensive to load, or access must be checked before the real service is called. | Implement / Core |

### Behavioral design patterns

| Topic | Focus | Depth / priority |
|---|---|---|
| [Chain of Responsibility](/technical-foundations/object-oriented-design-and-design-patterns/chain-of-responsibility/) | An approval request escalates from a team lead to a director when a limit is exceeded. | Apply / Role-dependent |
| [Command](/technical-foundations/object-oriented-design-and-design-patterns/command/) | A toolbar action must be invoked later, logged or placed in an undo history. | Implement / Core |
| [Interpreter](/technical-foundations/object-oriented-design-and-design-patterns/interpreter/) | A feature-flag expression language combines boolean flags with AND, OR and NOT. | Defend / Advanced |
| [Iterator](/technical-foundations/object-oriented-design-and-design-patterns/iterator/) | Clients should traverse a tree or paginated collection without knowing its storage layout. | Implement / Core |
| [Mediator](/technical-foundations/object-oriented-design-and-design-patterns/mediator/) | A dialog must enable submit when fields are valid and reset other widgets on selection changes. | Apply / Role-dependent |
| [Memento](/technical-foundations/object-oriented-design-and-design-patterns/memento/) | An editor needs bounded undo snapshots for text content. | Apply / Role-dependent |
| [Observer](/technical-foundations/object-oriented-design-and-design-patterns/observer/) | Several views need updates when a document changes. | Implement / Core |
| [State](/technical-foundations/object-oriented-design-and-design-patterns/state/) | An order accepts cancellation before shipment but rejects it after shipping. | Implement / Core |
| [Strategy](/technical-foundations/object-oriented-design-and-design-patterns/strategy/) | Checkout calculates discounts using customer-specific pricing policies. | Implement / Core |
| [Template Method](/technical-foundations/object-oriented-design-and-design-patterns/template-method/) | Import jobs share validate, transform and save stages but parse different input formats. | Apply / Role-dependent |
| [Visitor](/technical-foundations/object-oriented-design-and-design-patterns/visitor/) | A fixed expression tree needs formatting, evaluation and static analysis operations. | Apply / Role-dependent |

### Applied object-oriented design

| Topic | Focus | Depth / priority |
|---|---|---|
| [UML class and sequence diagrams](/technical-foundations/object-oriented-design-and-design-patterns/uml-class-and-sequence-diagrams/) | A minimal consistent diagram makes ownership, responsibilities, and runtime collaboration reviewable. UML is a communication tool, not an implementation plan. | Apply / Core |
| [Domain modeling and responsibility assignment](/technical-foundations/object-oriented-design-and-design-patterns/domain-modeling-and-responsibility-assignment/) | A model should support business behavior rather than merely mirror database tables or build needless class hierarchies. | Apply / Core |
| [Entities and value objects](/technical-foundations/object-oriented-design-and-design-patterns/entities-and-value-objects/) | Using value objects brings validation and units into the type system; treating every object as an entity creates avoidable identity and persistence complexity. | Implement / Core |
| [Object-oriented design anti-patterns](/technical-foundations/object-oriented-design-and-design-patterns/object-oriented-design-anti-patterns/) | Patterns used without context can increase coupling, change amplification and testing costs. | Apply / Core |
| [Refactoring towards patterns](/technical-foundations/object-oriented-design-and-design-patterns/refactoring-towards-patterns/) | A safe transformation exposes a variation point after tests characterize behavior rather than rewriting a system to fit a pattern. | Apply / Core |
| [Testability and object-oriented design](/technical-foundations/object-oriented-design-and-design-patterns/testability-and-object-oriented-design/) | Stable behavioral tests make refactoring safer. Excessive mocking of implementation details can make change harder. | Implement / Core |
| [Object-oriented vs functional design](/technical-foundations/object-oriented-design-and-design-patterns/object-oriented-vs-functional-design/) | Choose a representation that makes state, changes and dependencies clear. Neither paradigm guarantees immutability, testability or reuse automatically. | Defend / Role-dependent |
| [Design pattern selection and tradeoffs](/technical-foundations/object-oriented-design-and-design-patterns/design-pattern-selection-and-tradeoffs/) | Pattern vocabulary helps communicate intent, but counting patterns or reproducing a diagram can produce needless complexity. | Apply / Core |
| [Modern alternatives to GoF patterns](/technical-foundations/object-oriented-design-and-design-patterns/modern-alternatives-to-gof-patterns/) | A modern implementation may need fewer classes while retaining the same design problem and tradeoffs. Language features do not automatically solve ownership, lifecycle or concurrency. | Defend / Role-dependent |

## Suggested route

- Refresh the fundamentals of object boundaries, composition and contracts; revisit the matching [low-level design topics](/technical-foundations/software-construction-and-lld/) as needed.
- Apply all five SOLID principles to one small application. Explain what each improves, and what its application costs.
- Start with common GoF patterns (Factory Method, Builder, Adapter, Decorator, Command, Observer, State and Strategy). Learn the other patterns by recognizing their problem and comparing alternatives.
- Use the applied topics to design a reservation or checkout system, draw its relationships, implement it, test failures, and revise it for a changed requirement. Justify each abstraction, including the ones you deliberately avoid.

## Track self-assessment

- **Conceptual understanding:** distinguish the intent of similar patterns and explain SOLID as context-dependent heuristics.
- **Hands-on ability:** implement a cohesive model, choose patterns where worthwhile, and test contracts, state changes and failure cases.
- **Experience evidence:** describe a real design change, the alternatives considered, and its observed cost or benefit. Separate practice from production experience.

## Books for deeper study

| Book | Why read it / suggested scope | Access |
|---|---|---|
| [Design Patterns: Elements of Reusable Object-Oriented Software — Gamma, Helm, Johnson and Vlissides](https://www.oreilly.com/library/view/design-patterns-elements/0201633612/) | The original GoF catalog. Read the introduction and individual Intent, Motivation, Applicability and Consequences sections. Examples use C++ and Smalltalk. | Paid book |
| [Head First Design Patterns, 2nd edition — Eric Freeman and Elisabeth Robson](https://www.oreilly.com/library/view/head-first-design/9781492077992/) | Learn common patterns through approachable, worked Java examples and exercises. | Paid book |
| [Applying UML and Patterns, 3rd edition — Craig Larman](https://www.oreilly.com/library/view/applying-uml-and/0131489062/) | Use the GRASP and UML chapters for responsibility assignment and iterative design. | Paid book |
| [Game Programming Patterns — Robert Nystrom](https://gameprogrammingpatterns.com/) | Read Command, Flyweight, Observer, State and Component for practical design forces and costs; C++ examples. | Free online; print available |
| [Refactoring, 2nd edition — Martin Fowler](https://martinfowler.com/books/refactoring.html) | Use the opening worked example and individual transformations when modifying a design under tests. | Paid book; catalog free online |
| [Architecture Patterns with Python — Harry Percival and Bob Gregory](https://www.cosmicpython.com/book/preface.html) | Follow domain modeling and dependency injection in a coherent project. | Free online; print available |

## Overarching resources

- [Refactoring.Guru: Design patterns](https://refactoring.guru/design-patterns) — Illustrated catalog, examples and comparisons for 22 GoF patterns; use the dedicated Interpreter topic for that additional pattern.
- [Java Design Patterns](https://java-design-patterns.com/patterns/) — Open Java implementations of classical and newer patterns; select entries matching your problem.
- [MIT Software Construction](https://web.mit.edu/6.031/www/sp21/) — Read specifications, abstract data types, representation invariants and equality.
- [Dev.java: Object-oriented programming](https://dev.java/learn/language/oop/) — Review syntax and language-specific semantics before implementing examples.
- [Design Patterns and Their Tradeoffs](/technical-foundations/software-construction-and-lld/design-patterns-and-their-tradeoffs/) — The broader construction track's introduction to choosing design patterns.
