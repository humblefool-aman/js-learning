# JavaScript Event Loop

JavaScript is **synchronous** and **single-threaded** by default. This means that one call stack is used to execute JavaScript code, one function at a time.

The browser or Node.js provides extra APIs around the JavaScript engine. These APIs perform work that could otherwise block the main thread, such as timers, DOM events, and network requests.

![JavaScript Event Loop diagram](js-event-loop.png)

## Main Parts of the Event Loop

### 1. JavaScript Engine

The JavaScript engine contains:

- **Call Stack**: Keeps track of functions currently executing.
- **Memory Heap**: Stores variables and objects.

The call stack is **LIFO** (Last In, First Out). A function is added when it starts and removed when it finishes.

```javascript
function greet() {
  console.log("Hello");
}

function start() {
  greet();
  console.log("Started");
}

start();
```

Execution order:

1. `start()` enters the call stack.
2. `greet()` enters above `start()`.
3. `greet()` finishes and is removed.
4. `"Started"` is logged.
5. `start()` finishes and is removed.

### 2. Web/API Environment

The JavaScript engine itself does not manage browser timers or DOM events directly. The browser environment provides APIs such as:

- `setTimeout`
- `setInterval`
- `fetch`
- DOM event listeners
- `addEventListener`

When JavaScript calls one of these APIs, the browser starts the work and JavaScript can continue executing.

```javascript
  setTimeout(() => {
    console.log("Timer callback");
  }, 1000);

  console.log("Continue immediately");
```

### 3. Callback or Task Queue

After a browser API finishes, its callback is moved to a queue.

Examples:

- A timer expires.
- A user clicks a button.
- A network response arrives.
- A browser operation completes.

The queue follows **FIFO** (First In, First Out): callbacks enter at one end and are taken from the other.

### 4. Event Loop

The event loop constantly checks:

```text
  Is the call stack empty?
          |
          v
  Move the next callback from the queue to the call stack
```

The event loop runs a queued callback only when the call stack is empty. It does not interrupt a running function.

## Complete Event Loop Flow

```text
          JavaScript code
                |
                v
          Call Stack ----> Empty when function execution finishes
                |
                | calls a Web API
                v
          Web API / Browser
                |
                | registers callback and starts work
                v
          Callback / Task Queue
                |
                | waiting while the stack is busy
                v
          Event Loop ----> Moves callback to stack when stack is empty
```

## Example: `setTimeout`

```javascript
      console.log("A");

      setTimeout(() => {
        console.log("B");
      }, 0);

      console.log("C");
```

Output:

```text
      A
      C
      B
```

Even though the delay is `0`, `"B"` is not printed immediately. The timer callback is queued, and the event loop does not move it to the call stack until the currently running code finishes.

## Example: Promise Microtasks

JavaScript has a separate **microtask queue** for promises and certain other operations.

Microtasks have priority over regular callback or task queue entries.

```javascript
console.log("1");

Promise.resolve().then(() => {
  console.log("2");
});

setTimeout(() => {
  console.log("3");
}, 0);

console.log("4");
```

Output:

```text
1
4
2
3
```

Why this happens:

1. `1` is logged directly.
2. The promise callback enters the microtask queue.
3. The timer callback enters the task queue.
4. `4` is logged directly.
5. The call stack becomes empty.
6. The event loop runs the microtask, `"2"`.
7. Then it runs the timer callback, `"3"`.


## Common Mistake

`setTimeout(callback, 1000)` does **not** guarantee that the callback will run exactly after 1000 milliseconds.

It guarantees that the browser will place the callback in the queue after at least approximately 1000 milliseconds. The callback runs later if the call stack is busy.

## Real-World Example

```javascript
      const button = document.querySelector("#save");

      console.log("Before listener");

      button.addEventListener("click", () => {
        console.log("Button clicked");
      });

      console.log("After listener");
```

The listener registration does not stop the rest of the script. When the user clicks the button, the browser adds the click callback to the queue. The event loop executes it only after the call stack is empty.

## Key Takeaways

- JavaScript executes code through a call stack.
- JavaScript is single-threaded.
- Browser APIs handle asynchronous work outside the JavaScript engine.
- Completed asynchronous work registers a callback.
- The callback waits in a queue.
- The event loop moves callbacks to the call stack only when it is empty.
- Microtasks, such as promise callbacks, run before regular task queue callbacks.
- Blocking JavaScript code prevents the event loop from processing queued work.
