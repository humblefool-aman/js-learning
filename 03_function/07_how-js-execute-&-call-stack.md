HOW JAVASCRIPT EXECUTES CODE AND THE CALL STACK
Source topic: Chai aur JavaScript - How JavaScript Executes Code + Call Stack
Video: https://www.youtube.com/watch?v=ByhtOgF6uYM

============================================================
1. WHY THIS TOPIC IS IMPORTANT
============================================================

JavaScript is a synchronous, single-threaded language.

- Synchronous: JavaScript usually executes one statement at a time.
- Single-threaded: JavaScript has one main execution thread.
- Each statement is executed within an execution context.
- Function calls are managed using a call stack.
- Asynchronous operations require browser or Node.js APIs and are not
  completed directly on the JavaScript call stack.

Understanding execution context and the call stack helps explain:
    - Hoisting
    - Scope
    - Variable initialization
    - Function call behavior
    - Recursive calls
    - Stack overflow errors
    - Debugging with browser or VS Code developer tools


============================================================
2. JAVASCRIPT ENGINE
============================================================

A JavaScript engine executes JavaScript code. Common engines include:
- V8: Chrome and Node.js
- SpiderMonkey: Firefox
- JavaScriptCore: Safari

The engine typically combines three main components:
- Memory/heap: Stores objects and values that need memory.
- Call stack: Tracks currently executing execution contexts.
- Code execution area: Executes statements from the active context.

The browser or Node.js runtime provides additional APIs, such as:
- setTimeout
- setInterval
- fetch
- DOM APIs
- Node.js file-system APIs

JavaScript alone does not own every asynchronous API. The runtime arranges
waiting and later callbacks, while JavaScript executes callback functions
when the call stack is available.


============================================================
3. EXECUTION CONTEXT
============================================================

An execution context is the environment in which JavaScript code is evaluated
and executed. It contains:
- Variables
- Functions
- The value of this
- A reference to the outer lexical environment

Types of execution contexts:

1. Global Execution Context (GEC)
   - Created before the script starts executing.
   - Only one global execution context normally exists.
   - In a browser, global code and the window object are related.
   - In Node.js, top-level module code has module-specific behavior.

2. Function Execution Context (FEC)
   - Created every time a function is invoked.
   - Each function call gets a new execution context.
   - The context is destroyed after the function finishes or returns.

3. Eval Execution Context
   - Created by eval().
   - It is best avoided because eval can create security and performance risks.

Every execution context is also associated with its lexical environment.
Lexical environment means that a function can access variables in the scope
where it was defined and in its outer scopes.


============================================================
4. GLOBAL EXECUTION CONTEXT
============================================================

When a JavaScript file starts, the JavaScript engine creates a global
execution context. A common two-phase description is:

1. Memory Creation Phase
2. Execution Phase

The exact implementation inside an engine is more optimized, but this mental
model correctly explains what developers observe.


============================================================
5. MEMORY CREATION PHASE
============================================================

During the memory creation phase, JavaScript scans the code and allocates
memory for variables and function declarations.

For declarations such as:

    let val1 = 10;
    let val2 = 5;

    function addNum(num1, num2) {
        let total = num1 + num2;
        return total;
    }

    let result1 = addNum(val1, val2);
    let result2 = addNum(10, 2);

The global memory phase is roughly:

    val1     -> undefined
    val2     -> undefined
    addNum   -> function reference
    result1  -> undefined
    result2  -> undefined

Important details:
- Function declarations are stored as callable function objects.
- let and const declarations are in a TDZ (Temporal Dead Zone) until they are
  initialized. They may appear uninitialized in a debugger rather than having
  the value undefined.
- Simple descriptions often show let and const as undefined during the memory
  phase, but the TDZ is a more precise model.
- var declarations are initialized with undefined in the classic model.
- Class declarations and imports are also hoisted in a blocked or uninitialized
  state and cannot be accessed before initialization.

The memory phase does not execute function bodies. It only prepares the
current scope.


============================================================
6. EXECUTION PHASE
============================================================

After memory allocation, the engine executes the code one statement at a time.
Using the same example:

    val1 = 10
    val2 = 5

No assignment occurs to addNum because it was already recorded as a function.

When JavaScript reaches:

    let result1 = addNum(val1, val2);

it evaluates val1 and val2, calls addNum, and creates a new function execution
context.


============================================================
7. FUNCTION EXECUTION CONTEXT
============================================================

Every function call creates a function execution context with its own memory
creation and execution phases.

For the first call addNum(val1, val2):

Call arguments:
    num1 = 10
    num2 = 5

Function memory creation phase:
    num1  -> undefined or uninitialized, then receives argument 10
    num2  -> undefined or uninitialized, then receives argument 5
    total -> undefined or uninitialized

Function execution phase:
    total = num1 + num2
    total = 15
    return 15

The returned value is sent back to the global execution context:

    result1 = 15

The function execution context is then removed from the call stack.

For the second call addNum(10, 2):

    num1 = 10
    num2 = 2
    total = 12
    return 12

The global execution context receives the value:

    result2 = 12


============================================================
8. CALL STACK
============================================================

A call stack is a Last-In, First-Out (LIFO) stack that stores execution
contexts.

LIFO behavior means:
- The last item added is the first item removed.
- A function that is called most recently executes first.
- A function must return before the caller resumes.

Stack operations:
- Push: Add a new execution context when a function is called.
- Pop: Remove an execution context when a function returns or throws.

Typical stack for the example:

1. Global Execution Context pushed
2. addNum(10, 5) pushed
3. addNum(10, 5) popped after returning 15
4. addNum(10, 2) pushed
5. addNum(10, 2) popped after returning 12
6. Global Execution Context remains until script completion

Text representation:

    [addNum(10, 5)]
    [Global Execution Context]

After return:

    [Global Execution Context]


============================================================
9. COMPLETE EXAMPLE WALKTHROUGH
============================================================

Code:

    let val1 = 10;
    let val2 = 5;

    function addNum(num1, num2) {
        let total = num1 + num2;
        return total;
    }

    let result1 = addNum(val1, val2);
    let result2 = addNum(10, 2);

Memory Creation Phase:

    val1 = undefined
    val2 = undefined
    addNum = function
    result1 = undefined
    result2 = undefined

Execution Phase:

    val1 = 10
    val2 = 5
    addNum(val1, val2) creates a function execution context
    total = 15
    addNum returns 15
    result1 = 15
    addNum(10, 2) creates another function execution context
    total = 12
    addNum returns 12
    result2 = 12


============================================================
10. HOISTING
============================================================

The execution-context model explains hoisting.

Function declarations:

    console.log(greet("Aman"));

    function greet(name) {
        return `Hello, ${name}`;
    }

This works because the function declaration is available during memory setup.

var declarations:

    console.log(value);
    var value = 10;

Output:

    undefined

This occurs because var is initialized to undefined during the memory phase.

let and const declarations:

    console.log(value);
    let value = 10;

This throws a ReferenceError because value is in the Temporal Dead Zone.

Industry recommendation:
- Prefer let and const.
- Declare variables before use.
- Avoid depending on hoisting.
- Use function declarations for genuinely reusable top-level utilities.
- Use arrows or function expressions when lexical and typed behavior matters.


============================================================
11. TEMPORAL DEAD ZONE (TDZ)
============================================================

The Temporal Dead Zone is the period from entering a scope until a let or const
binding is initialized.

    {
        console.log(name); // ReferenceError
        let name = "Aman";
    }

Why it matters:
- const bindings must always be initialized once.
- let bindings cannot be read or assigned during the TDZ.
- TDZ prevents class of bugs produced by the var undefined behavior.

The TDZ is not a separate physical zone in memory. It is a language rule that
controls when a lexical binding may be accessed.


============================================================
12. var, let, AND const IN EXECUTION CONTEXT
============================================================

var:
- Function/global scoped where declared.
- Initialized to undefined during the memory phase.
- Can be redeclared in the same scope.
- Modern code should generally avoid it.

let:
- Block scoped.
- Exists in the TDZ until initialized.
- Cannot be redeclared in the same scope.
- Value can be reassigned.

const:
- Block scoped.
- Exists in the TDZ until initialized.
- Cannot be redeclared or reassigned.
- An object or array held by const can still be mutated:

    const user = { name: "Aman" };
    user.name = "Rahul"; // Allowed
    user = {};            // TypeError


============================================================
13. STACK OVERFLOW
============================================================

If a function calls itself without a base case, every call adds another
execution context to the call stack.

    function count() {
        count();
    }

    count();

The stack eventually exceeds its engine limit and throws:

    RangeError: Maximum call stack size exceeded

Correct recursive pattern:

    function countDown(number) {
        if (number === 0) {
            return;
        }

        console.log(number);
        countDown(number - 1);
    }

countDown(5);

Each call is pushed. The base call returns. Then all previous calls pop,
resuming and finishing in reverse order.


============================================================
14. RECURSION AND RETURN VALUES
============================================================

Example:

    function factorial(number) {
        if (number === 1) {
            return 1;
        }

        return number * factorial(number - 1);
    }

    console.log(factorial(5)); // 120

Call stack sequence:

    factorial(5)
    factorial(4)
    factorial(3)
    factorial(2)
    factorial(1)

factorial(1) returns 1, then each outer call resumes:

    2 * 1 = 2
    3 * 2 = 6
    4 * 6 = 24
    5 * 24 = 120

Each recursive call needs memory for its own parameters and return address.
Large recursion should be replaced by iteration or tail-optimized techniques
when appropriate, but JavaScript tail-call support should not be assumed.


============================================================
15. SYNCHRONOUS CALL STACK AND ASYNC CODE
============================================================

JavaScript executes synchronous code on the call stack.

Example:

    console.log("Start");

    setTimeout(() => {
        console.log("Timeout callback");
    }, 0);

    console.log("End");

Expected output:

    Start
    End
    Timeout callback

Why:
- console.log("Start") executes immediately.
- setTimeout schedules the callback with the runtime.
- console.log("End") continues synchronously.
- The call stack becomes empty.
- The runtime queues and then invokes the callback.

setTimeout(..., 0) does not guarantee immediate callback execution. It means
"schedule after the current task finishes," subject to timers and event-loop
scheduling.


============================================================
16. EVENT LOOP CONNECTION
============================================================

The event loop coordinates when callback functions may enter the call stack.
The simplified flow is:

1. JavaScript executes the current synchronous script/task.
2. Runtime APIs handle timers, network operations, I/O, and DOM events.
3. Completed asynchronous work adds callbacks to queues.
4. The event loop moves eligible callbacks to the call stack.
5. A callback runs only when the call stack is empty.

Important queues include:
- Microtask queue: Promises, queueMicrotask, and related APIs
- Task/queue: Timers and I/O callbacks
- Rendering steps: Browser UI rendering opportunities

Microtasks are commonly processed before the next task. A precise ordering can
vary for browser internals and Node.js phases, but the central rule is:
the call stack must be empty before queued work is run.

Example:

    console.log("A");

    Promise.resolve().then(() => {
        console.log("B");
    });

    console.log("C");

Output:

    A
    C
    B


============================================================
17. THE STACK IS NOT THE HEAP
============================================================

Call stack:
- Stores execution contexts, function arguments, local primitive values,
  and references.
- Uses a predictable LIFO structure.
- Size is limited.

Heap:
- Stores object data, arrays, functions, closures, and other reference values.
- Managed by garbage collection.
- A variable on the stack may hold a reference to heap memory.

Example:

    const user = {
        name: "Aman"
    };

The variable user is associated with the current execution context, while the
object { name: "Aman" } is stored in heap memory. The variable holds a
reference to that object.


============================================================
18. CLOSURES AND EXECUTION CONTEXT
============================================================

A closure occurs when a function retains access to variables from its outer
lexical environment, even after the outer function's execution context has
been removed from the call stack.

Example:

    function createCounter() {
        let count = 0;

        return function () {
            count += 1;
            return count;
        };
    }

    const increment = createCounter();
    console.log(increment()); // 1
    console.log(increment()); // 2

The createCounter execution context has returned, but its count binding remains
reachable because the returned function closes over it.


============================================================
20. COMMON CALL-STACK ERRORS
============================================================

1. Infinite recursion
   Cause: Missing or unreachable base case.
   Fix: Define and verify a stopping condition.

2. Very deep recursion
   Cause: Too many nested function calls.
   Fix: Use iteration or a smaller recursive structure.

3. Callback unexpectedly undefined
   Cause: Function or callback is invoked before declaration or assignment.
   Fix: Initialize callbacks before use and validate callback input.

4. ReferenceError before initialization
   Cause: Accessing let or const inside the TDZ.
   Fix: Initialize bindings before use.

5. Function context confusion
   Cause: Assuming this follows lexical scope.
   Fix: Use normal methods for dynamic method context or arrows for lexical
   context.

6. Large synchronous work
   Cause: Blocking operations keep the call stack busy.
   Fix: Break work into smaller tasks, use Web Workers, or use async APIs.


============================================================
21. EXECUTION CHECKLIST
============================================================

When analyzing JavaScript code:

1. Identify the global execution context.
2. Scan for declarations and function bodies.
3. Apply hoisting and TDZ rules.
4. Execute each statement in order.
5. When a function is called, push a new function execution context.
6. Execute the function's memory and execution phases.
7. Return a value and pop the function context.
8. Continue the caller.
9. Repeat until the global task finishes.
10. Allow queued asynchronous callbacks to enter the stack later.


============================================================
22. SHORT SUMMARY
============================================================

- JavaScript execution begins with a global execution context.
- Execution contexts have a memory creation phase and an execution phase.
- Function calls create separate function execution contexts.
- The call stack uses Last-In, First-Out behavior.
- Finished or failed functions are removed from the stack.
- var, let, and const follow different initialization rules.
- The Temporal Dead Zone prevents access before let or const initialization.
- Recursive calls can fill and overflow the call stack.
- The event loop delivers asynchronous callbacks only when the stack is clear.
- Browser and Node.js runtime APIs are separate from the JavaScript call stack.
