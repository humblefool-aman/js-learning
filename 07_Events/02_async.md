<!--

    Javascript : 
        - Synchronous
        - single threaded
        - execute one line of code at a time
        - each operation waits for the last one to complete before execution

    Execution Context : 
                        | -> cosole.log 1
                        | -> console.log 2
                        | -> function 1
                        |

-->


Blocking Code vs Non-Blocking Code in JavaScript

1. Blocking Code (Synchronous)
    Blocking code executes one operation at a time. The next line cannot execute until the current operation finishes.
 
    ```javascript
        console.log("Start");

        function wait() {
            const start = Date.now();

            // Block execution for 3 seconds
            while (Date.now() - start < 3000) {
                // Waiting
            }
        }

        wait();

        console.log("End");
    ```

Explanation:
    1. Start is printed.
    2. wait() starts executing.
    3. JavaScript gets blocked for 3 seconds.
    4. Only after 3 seconds, End is printed.



2. Non-Blocking Code (Asynchronous)
    Non-blocking code allows JavaScript to continue executing other code while waiting for an asynchronous operation to complete.

    ```javascript
        console.log("Start");

        setTimeout(() => {
            console.log("Inside setTimeout");
        }, 3000);

        console.log("End");
    ```

    Output:
        Start
        End
        (wait for 3 seconds)
        Inside setTimeout


    Explanation:
        1. Start is printed.
        2. setTimeout() schedules a callback for approximately 3 seconds later.
        3. JavaScript continues executing without waiting.
        4. End is printed.
        5. After the timer expires, the callback is executed when the event loop can process it.


    **** Usually, asynchronous APIs are designed to be non-blocking, but asynchronous and non-blocking are not exactly the same concept. ****

Understand with this example
    Imagine ordering food:
        - Synchronous + Blocking: You order food and wait at the counter until it's ready.
        - Asynchronous + Non-Blocking: You order food, receive a token, and do other things while it's being prepared.
        - Asynchronous + Blocking: You start an asynchronous process but then occupy the main thread with a long-running task, preventing other JavaScript callbacks from running.



//------------------------------------------------------------------------------------------


