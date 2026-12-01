# API Requests and the V8 Engine

> **Lecture:** [API request and V8 engine | chai aur JavaScript](https://www.youtube.com/watch?v=pDPAcYdSse8)  
> **Purpose:** A concise but complete set of notes for revision and interview preparation.
> **Extra interview context:** Modern `fetch` usage, HTTP status handling, and common interview pitfalls are included alongside the core API/XHR and V8 concepts.

---

## 1. The Big Picture

A JavaScript application often needs data from another system:

```text
  JavaScript app  -- HTTP request -->  Server
  JavaScript app  <-- HTTP response --  Server
```

-- The app sends a **request** to an API endpoint. 
-- The server processes it and returns a **response**, commonly containing JSON. 
-- JavaScript then handles the response and updates the UI.

Keep the responsibilities separate:

- **JavaScript engine (e.g. V8):** parses and executes JavaScript.
- **Runtime (browser or Node.js):** provides host APIs such as networking,
  timers, and—in browsers—the DOM.
- **Server:** handles the request and produces the response.

V8 does not itself send HTTP requests. Browser networking APIs or Node.js
runtime APIs perform that work; JavaScript calls those APIs and handles their
results.

---

## 2. API and HTTP Essentials

An **API (Application Programming Interface)** is a defined way for software
components to communicate. A web API commonly exposes resources over HTTP.

An **endpoint** is a URL for a particular resource or operation, for example:

```text
    https://api.example.com/users/42
```

An HTTP request typically includes:

| Part | Meaning |
|---|---|
| URL | Server and resource to contact |
| Method | Intended operation |
| Headers | Metadata such as content type or authorization |
| Body | Optional data sent to the server |

Common methods:

| Method | Typical use |
|---|---|
| `GET` | Read data |
| `POST` | Create a resource or submit data |
| `PUT` | Replace a resource |
| `PATCH` | Partially update a resource |
| `DELETE` | Delete a resource |

Common response status codes:

| Status | Meaning |
|---|---|
| `200 OK` | Request succeeded |
| `201 Created` | Resource was created |
| `204 No Content` | Succeeded with no response body |
| `400 Bad Request` | Request is invalid |
| `401 Unauthorized` | Authentication is missing or invalid |
| `403 Forbidden` | Caller is not allowed to perform the operation |
| `404 Not Found` | Resource was not found |
| `500 Internal Server Error` | Server failed while handling the request |

**Important:** HTTP error statuses such as `404` are still completed HTTP
responses. They are not the same thing as a network failure.

---

## 3. The XMLHttpRequest Lifecycle

`XMLHttpRequest` (XHR) is a browser API for making HTTP requests. It is often
used to explain the request lifecycle and is still useful when maintaining
older code.

Its `readyState` values are:

| Value | Constant | Meaning |
|---:|---|---|
| `0` | `UNSENT` | Request created; `open()` has not been called |
| `1` | `OPENED` | `open()` has been called |
| `2` | `HEADERS_RECEIVED` | `send()` called; response headers received |
| `3` | `LOADING` | Response body is being received |
| `4` | `DONE` | Operation completed; inspect status and response |

The state sequence is a useful mental model, but applications should not
assume every intermediate state will be observed by their handler.

### A basic XHR GET request

```js
const xhr = new XMLHttpRequest();

xhr.open("GET", "https://api.example.com/users/42", true);

xhr.onload = () => {
  // `load` means an HTTP response arrived; it does not mean the status is 2xx.
  if (xhr.status < 200 || xhr.status >= 300) {
    console.error(`HTTP error: ${xhr.status}`);
    return;
  }

  try {
    const user = JSON.parse(xhr.responseText);
    console.log(user);
  } catch (error) {
    console.error("The server response was not valid JSON:", error);
  }
};

xhr.onerror = () => {
  console.error("The request failed at the network level.");
};

xhr.send();
```

What happens:

1. `new XMLHttpRequest()` creates the request object.
2. `open(method, url, async)` configures it. `true` means asynchronous.
3. Event handlers are registered.
4. `send()` starts the request.
5. The browser performs the network operation without blocking the JavaScript
   thread while it waits.
6. When a response or network error occurs, the browser dispatches the relevant
   event and JavaScript handles it.

For a request with a body, provide it to `send()`. For JSON, set a
`Content-Type: application/json` header and send `JSON.stringify(data)`.

### `readyState` versus `status`

- **`readyState`** describes progress through the XHR lifecycle.
- **`status`** is the HTTP status code returned by the server.
- Check the status only after the request completes.
- `readyState === 4` means the operation is done; it does **not** by itself
  mean the request succeeded.
- An HTTP `404` commonly reaches the completed state. A network error is a
  different failure.

You may also see `onreadystatechange` in older examples:

```js
xhr.onreadystatechange = () => {
  if (xhr.readyState === XMLHttpRequest.DONE) {
    console.log(xhr.status, xhr.responseText);
  }
};
```

For new XHR code, `load`, `error`, `timeout`, and `abort` handlers are usually
easier to reason about than doing all handling inside
`onreadystatechange`.

---

## 4. Modern Alternative: `fetch`

For most new browser and modern Node.js code, `fetch` is the standard
Promise-based interface:

```js
async function getUser(id) {
  const response = await fetch(
    `https://api.example.com/users/${encodeURIComponent(id)}`
  );

  // `fetch` rejects for network-level failures, not ordinary HTTP 4xx/5xx.
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  return response.json();
}

getUser(42)
  .then((user) => console.log(user))
  .catch((error) => console.error("Could not load user:", error));
```

`response.json()` is asynchronous and returns a Promise. It parses the response
body; it does not mean the server sent a JavaScript object directly.

### XHR and `fetch` at a glance

| XHR | `fetch` |
|---|---|
| Event/callback-oriented API | Promise-based API |
| Exposes `readyState` and progress events | Simpler request/response interface |
| Common in older code and some upload-progress use cases | Preferred for most new requests |
| HTTP error statuses require checking `status` | HTTP error statuses require checking `response.ok` |

---

## 5. JSON in the Request/Response Flow

JSON is a text format for exchanging structured data. It is not the same thing
as a JavaScript object.

```js
const user = { name: "Aman", active: true };
const jsonText = JSON.stringify(user); // object -> JSON text

const parsedUser = JSON.parse(jsonText); // JSON text -> object
```

With `fetch`, `response.json()` performs the response-body parsing step for
you. JSON cannot represent values such as functions or `undefined`.

---

## 6. What Is V8?

**V8** is Google’s open-source JavaScript and WebAssembly engine. It is used by
Chrome and also embedded in environments such as Node.js and Deno.

Other browsers use other engines; for example, Firefox uses SpiderMonkey and
Safari uses JavaScriptCore.

At a high level, an engine:

1. Parses JavaScript and checks its syntax.
2. Produces an internal representation of the program.
3. Executes code, often using an interpreter and/or compiled machine code.
4. Optimizes frequently executed code when profitable.
5. Manages memory and garbage-collects objects that are no longer reachable.

V8’s implementation changes over time. Modern V8 uses multiple execution and
optimization tiers; the exact pipeline is an implementation detail, not a
JavaScript language guarantee.

### Engine versus runtime

| Component | Examples of responsibility |
|---|---|
| V8 engine | Parse and execute JavaScript; manage engine memory |
| Browser runtime | DOM, timers, `fetch`, events, rendering, networking |
| Node.js runtime | Node APIs, file system, process, networking, event loop |

The browser and Node.js both use V8 in common configurations, but they do not
provide the same APIs. For example, `document` is a browser API, not a V8
feature.

---

## 7. Why an API Request Does Not Freeze JavaScript

JavaScript normally runs one task at a time on its main execution thread.
Network work can take much longer than a typical statement, so the runtime
handles the waiting outside the JavaScript call stack.

```text
JavaScript calls fetch/XHR
          |
          v
Runtime starts network work; JS continues
          |
          v
Response arrives (or request fails)
          |
          v
Runtime schedules the relevant callback/Promise continuation
          |
          v
JavaScript handles it when the stack can run more work
```

The exact browser and Node.js scheduling details differ, but the key idea is
that a Promise does not make the network request itself run on V8’s call stack.
The runtime coordinates the operation and later schedules JavaScript work.

---

## 8. Common Interview Questions

### What is the difference between a JavaScript engine and a runtime?

The engine executes JavaScript. A runtime embeds an engine and supplies
environment APIs. For example, a browser adds the DOM and `fetch`; Node.js
adds APIs such as `process` and file-system access.

### Does V8 make an API request?

No. V8 executes the JavaScript that calls an API. The browser or Node.js
runtime provides networking facilities and coordinates the request.

### What is the difference between `readyState` and HTTP `status`?

`readyState` reports the progress of an XHR operation. `status` reports the
server’s HTTP result, such as `200` or `404`. A completed request can still
have an unsuccessful HTTP status.

### Does `fetch` reject when the server returns `404`?

No. A `404` is a valid HTTP response, so `fetch` normally fulfills with a
`Response`. Check `response.ok` or `response.status`. The Promise rejects for
failures such as network errors.

### Is `response.json()` synchronous?

No. It returns a Promise because reading the response body is asynchronous.
Use `await response.json()` or handle the returned Promise.

### Why is JSON parsing needed?

The response body is data (often JSON text), not automatically a JavaScript
object. Parsing converts valid JSON text into JavaScript values.

### What does `async` mean in `xhr.open("GET", url, true)`?

It requests asynchronous operation. With asynchronous XHR, the call to
`send()` returns while the runtime waits for the network response. Synchronous
XHR can block the main thread and is generally discouraged.

---

## 9. Frequent Mistakes

- Treating `readyState === 4` as proof of HTTP success.
- Assuming an HTTP `404` triggers `onerror` in XHR or rejects `fetch`.
- Forgetting to check `response.ok` when using `fetch`.
- Treating `response.json()` as an already-parsed, synchronous value.
- Saying that V8 provides `fetch`, the DOM, or all browser APIs.
- Calling JSON a JavaScript object rather than a text format.
- Assuming asynchronous code runs in parallel on the JavaScript thread.
- Assuming `setTimeout` or a network callback runs at an exact time; it runs
  when eligible and when the runtime can schedule JavaScript.

---

## 10. Last-Minute Revision

```text
API                 = contract/interface for software communication
HTTP request        = method + URL + headers + optional body
HTTP response       = status + headers + optional body
readyState          = XHR progress
status              = HTTP result code
JSON.stringify      = JavaScript value -> JSON text
JSON.parse          = JSON text -> JavaScript value
V8                  = JavaScript engine
Browser/Node runtime= engine + environment-specific APIs and scheduling
fetch               = Promise-based; check response.ok for HTTP errors
```

**Interview summary:** JavaScript calls a host-provided networking API; the
runtime performs and waits for the network operation. When the result is
available, the runtime schedules JavaScript to process it. V8 executes that
JavaScript, but the browser or Node.js—not V8 itself—provides the networking
and environment APIs.
