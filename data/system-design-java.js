export const systemDesignJavaClass = {
  id: "system-design-java",
  title: "System Design - Java Implementations",
  questions: [
    {
      id: "circuit-breaker",
      title: "Implement a Circuit Breaker with CLOSED, OPEN and HALF_OPEN states",
      topic: "System Design",
      difficulty: "Medium",
      problem: `Implement a circuit breaker that wraps calls to an unreliable service.
It should support three states:
- CLOSED: requests flow normally; failures are counted.
- OPEN: requests fail fast for a cooldown period.
- HALF_OPEN: allow a limited probe request; success closes circuit, failure opens it again.`,
      intuition: `Real-life analogy:
Think of an electrical MCB switch in your home. When there is a fault, it trips (opens) to protect the house. After some time, you can try turning it on carefully.

What problem it solves:
If a downstream service is failing, calling it again and again wastes time and can make the whole system slow.

How it works (simple steps):
1. CLOSED: allow calls. Count failures. If failures reach a limit, move to OPEN.
2. OPEN: do not call the service. Return/fail fast until cooldown time passes.
3. HALF_OPEN: allow one test call (probe). If it works, go to CLOSED. If it fails, go back to OPEN.

Why this approach:
It stops repeated failures quickly and gives the failing service time to recover.

One thing to remember:
Threshold and cooldown values must be tuned carefully; too strict causes unnecessary blocking, too loose causes slow failures.`,
      examples: [
        {
          input: `threshold=2, cooldown=3s. Calls: success, fail, fail, call during cooldown, call after cooldown success`,
          output: `States: CLOSED->CLOSED->OPEN->OPEN(fail fast)->HALF_OPEN->CLOSED`,
          explanation: `Two failures open the circuit. During cooldown it fails fast. After cooldown a probe succeeds and closes it.`
        }
      ],
      solution: `import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;
import java.util.concurrent.atomic.AtomicReference;
import java.util.function.Supplier;

class CircuitBreaker {
    enum State { CLOSED, OPEN, HALF_OPEN }

    private final int failureThreshold;     // How many failures before opening.
    private final long openTimeoutMillis;   // How long to stay OPEN before probing.
    private final AtomicInteger failureCount = new AtomicInteger(0);
    private final AtomicLong openedAt = new AtomicLong(0);
    private final AtomicReference<State> state = new AtomicReference<>(State.CLOSED);

    public CircuitBreaker(int failureThreshold, long openTimeoutMillis) {
        this.failureThreshold = failureThreshold;
        this.openTimeoutMillis = openTimeoutMillis;
    }

    public <T> T call(Supplier<T> action) throws Exception {
        // If OPEN and cooldown passed, move to HALF_OPEN and allow one probe.
        if (state.get() == State.OPEN) {
            if (System.currentTimeMillis() - openedAt.get() >= openTimeoutMillis) {
                state.compareAndSet(State.OPEN, State.HALF_OPEN);
            } else {
                throw new RuntimeException("Circuit is OPEN: fail fast");
            }
        }

        if (state.get() == State.OPEN) {
            throw new RuntimeException("Circuit is OPEN: fail fast");
        }

        try {
            T result = action.get(); // Call the real service.
            onSuccess();
            return result;
        } catch (Exception e) {
            onFailure();
            throw e;
        }
    }

    private void onSuccess() {
        // Any success in HALF_OPEN means service is healthy again.
        failureCount.set(0);
        state.set(State.CLOSED);
    }

    private void onFailure() {
        if (state.get() == State.HALF_OPEN) {
            tripOpen(); // Probe failed: open again.
            return;
        }
        int failures = failureCount.incrementAndGet();
        if (failures >= failureThreshold) {
            tripOpen();
        }
    }

    private void tripOpen() {
        state.set(State.OPEN);
        openedAt.set(System.currentTimeMillis());
    }

    public State getState() {
        return state.get();
    }
}

/*
Example walkthrough:
threshold=2, cooldown=3000ms

1) success() -> CLOSED, failureCount=0
2) fail()    -> CLOSED, failureCount=1
3) fail()    -> failureCount=2 >= 2 => OPEN, openedAt=now
4) call() before cooldown -> fail fast (no service call)
5) cooldown passes -> state becomes HALF_OPEN on next call
6) probe success() -> CLOSED, failureCount=0
*/`,
      notes: `Time: O(1) per call. Space: O(1). In production, add metrics, half-open max probes, and thread-safe probe control.`,
      animation: {
        description: `Circuit breaker state machine. Watch failures increase, circuit open, fail-fast, then probe to close.`,
        rows: [
          { label: "state", values: ["CLOSED", "OPEN", "HALF_OPEN"] },
          { label: "result", values: ["-", "-", "-"] }
        ],
        steps: [
          { text: "Initial state is CLOSED. Requests can call the service.", highlights: { state: { current: [0] } }, rowValues: { result: ["-", "-", "-"] }, vars: { failures: "0", threshold: "2", cooldown: "3s" } },
          { text: "Request 1 succeeds. Stay CLOSED and keep failure count at 0.", highlights: { state: { current: [0] }, result: { leader: [0] } }, rowValues: { result: ["OK", "-", "-"] }, vars: { failures: "0", action: "call service" } },
          { text: "Request 2 fails. Count failure 1, but still CLOSED.", highlights: { state: { current: [0] }, result: { compare: [0] } }, rowValues: { result: ["FAIL", "-", "-"] }, vars: { failures: "1", action: "record failure" } },
          { text: "Request 3 fails. Failure count reaches threshold: move to OPEN.", highlights: { state: { current: [1] }, result: { compare: [1] } }, rowValues: { result: ["FAIL", "OPENED", "-"] }, vars: { failures: "2", action: "trip breaker" } },
          { text: "Request 4 arrives during cooldown. In OPEN state, fail fast without calling service.", highlights: { state: { current: [1] }, result: { compare: [2] } }, rowValues: { result: ["-", "FAIL FAST", "-"] }, vars: { cooldownLeft: ">0", action: "no service call" } },
          { text: "Cooldown passes. Next request moves circuit to HALF_OPEN for a probe.", highlights: { state: { current: [2] } }, rowValues: { result: ["-", "-", "PROBE"] }, vars: { cooldownLeft: "0", action: "allow 1 probe" } },
          { text: "Probe succeeds. Service looks healthy again, so move to CLOSED and reset failures.", highlights: { state: { current: [0] }, result: { leader: [2] } }, rowValues: { result: ["-", "-", "OK"] }, vars: { failures: "0", state: "CLOSED" } }
        ]
      }
    },
    {
      id: "custom-thread-pool",
      title: "Implement a custom Thread Pool",
      topic: "System Design",
      difficulty: "Medium",
      problem: `Implement a simple fixed-size thread pool. It should accept tasks, keep them in a queue, and execute them using a fixed number of worker threads. Support shutdown.`,
      intuition: `Real-life analogy:
Imagine a restaurant with 2 cooks and one order queue. New orders go to the queue; cooks pick the next order when free. You do not hire a new cook for every order.

What problem it solves:
Creating a new thread for every task is expensive and can overload the system.

How it works (simple steps):
1. Create N worker threads at startup.
2. Put incoming tasks into a task queue.
3. Idle workers take tasks from queue and run them.
4. On shutdown, stop accepting new tasks and let workers exit.

Why this approach:
It reuses threads and limits concurrency, so the system stays stable.

One thing to remember:
Queue size and worker count must be chosen carefully; too small causes waiting, too large causes overload.`,
      examples: [
        {
          input: `poolSize=2, submit 4 tasks`,
          output: `Tasks execute by 2 workers; extra tasks wait in queue`,
          explanation: `Only 2 tasks run at the same time; remaining tasks run when workers become free.`
        }
      ],
      solution: `import java.util.concurrent.BlockingQueue;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.atomic.AtomicBoolean;

class SimpleThreadPool {
    private final BlockingQueue<Runnable> taskQueue; // Tasks waiting to run.
    private final Thread[] workers;                  // Fixed worker threads.
    private final AtomicBoolean isShutdown = new AtomicBoolean(false);

    public SimpleThreadPool(int poolSize) {
        taskQueue = new LinkedBlockingQueue<>();
        workers = new Thread[poolSize];

        // Start fixed workers once.
        for (int i = 0; i < poolSize; i++) {
            workers[i] = new Thread(() -> {
                while (!isShutdown.get() || !taskQueue.isEmpty()) {
                    try {
                        Runnable task = taskQueue.poll();
                        if (task != null) {
                            task.run(); // Execute task on worker thread.
                        } else {
                            Thread.sleep(10); // Simple idle wait.
                        }
                    } catch (InterruptedException e) {
                        Thread.currentThread().interrupt();
                        break;
                    }
                }
            }, "worker-" + i);
            workers[i].start();
        }
    }

    public void submit(Runnable task) {
        if (isShutdown.get()) {
            throw new IllegalStateException("ThreadPool is shut down");
        }
        taskQueue.offer(task); // Add task to queue.
    }

    public void shutdown() {
        isShutdown.set(true); // Stop accepting new tasks.
    }
}

/*
Example walkthrough:
poolSize=2, tasks T1,T2,T3,T4

Initial: workers=[idle,idle], queue=[]

submit(T1) -> queue=[T1]
worker-1 takes T1 -> workers=[busy,idle], queue=[]
submit(T2) -> worker-2 takes T2 -> workers=[busy,busy]
submit(T3), submit(T4) -> queue=[T3,T4]
worker-1 finishes T1 -> takes T3
worker-2 finishes T2 -> takes T4
queue becomes empty, shutdown lets workers exit.
*/`,
      notes: `Submit is O(1). Space is O(queue size). Real pools handle interruptions, rejection policies, and worker lifecycle more carefully.`,
      animation: {
        description: `Fixed workers pick tasks from a queue. Dynamic cells show queue and worker status.`,
        rows: [
          { label: "queue", values: ["-", "-", "-", "-"] },
          { label: "workers", values: ["idle", "idle"] }
        ],
        steps: [
          { text: "Pool starts with 2 idle workers and empty queue.", rowValues: { queue: ["-", "-", "-", "-"], workers: ["idle", "idle"] }, vars: { submitted: "0", running: "0" } },
          { text: "Submit T1. Worker-1 picks it immediately.", highlights: { workers: { current: [0] } }, rowValues: { queue: ["-", "-", "-", "-"], workers: ["busy:T1", "idle"] }, vars: { submitted: "1", running: "1" } },
          { text: "Submit T2. Worker-2 picks it; both workers are busy.", highlights: { workers: { current: [0, 1] } }, rowValues: { queue: ["-", "-", "-", "-"], workers: ["busy:T1", "busy:T2"] }, vars: { submitted: "2", running: "2" } },
          { text: "Submit T3 and T4. No free worker, so tasks wait in queue.", highlights: { queue: { compare: [0, 1] } }, rowValues: { queue: ["T3", "T4", "-", "-"], workers: ["busy:T1", "busy:T2"] }, vars: { submitted: "4", queued: "2" } },
          { text: "Worker-1 finishes T1 and takes T3 from queue.", highlights: { workers: { leader: [0] }, queue: { current: [0] } }, rowValues: { queue: ["T4", "-", "-", "-"], workers: ["busy:T3", "busy:T2"] }, vars: { done: "T1", running: "T2,T3" } },
          { text: "Worker-2 finishes T2 and takes T4. Queue becomes empty.", highlights: { workers: { leader: [1] }, queue: { current: [0] } }, rowValues: { queue: ["-", "-", "-", "-"], workers: ["busy:T3", "busy:T4"] }, vars: { done: "T1,T2", queued: "0" } },
          { text: "All tasks done. Workers become idle; shutdown can exit cleanly.", highlights: { workers: { leader: [0, 1] } }, rowValues: { queue: ["-", "-", "-", "-"], workers: ["idle", "idle"] }, vars: { done: "T1,T2,T3,T4", shutdown: "true" } }
        ]
      }
    },
    {
      id: "thread-safe-lru-cache",
      title: "Implement a Thread-safe LRU Cache",
      topic: "System Design",
      difficulty: "Medium",
      problem: `Design an LRU (Least Recently Used) cache with get and put operations. When capacity is full, remove the least recently used item. Make it thread-safe.`,
      intuition: `Real-life analogy:
Think of a small study table that can hold only 3 books. When you use a book, you keep it on top. If table is full and you need a new book, remove the book you haven't used for longest time.

What problem it solves:
We want fast access to recently used data, but memory is limited.

How it works (simple steps):
1. Use a HashMap for O(1) key lookup.
2. Use a doubly linked list to track recent order: front = most recent, back = least recent.
3. On get/put hit, move item to front.
4. On put when full, remove back item (least recently used).
5. Use a lock so two threads do not change list/map at same time.

Why this approach:
HashMap gives speed; linked list gives correct recent-order updates.

One thing to remember:
Thread safety adds locking overhead; for very high concurrency, specialized concurrent structures may be used.`,
      examples: [
        {
          input: `cap=2; put(1,1), put(2,2), get(1), put(3,3), get(2)`,
          output: `get(1)=1, get(2)=-1`,
          explanation: `After get(1), key 1 becomes most recent. Putting 3 evicts key 2 (least recently used).`
        }
      ],
      solution: `import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.locks.ReentrantLock;

class LRUCache {
    private static class Node {
        int key, value;
        Node prev, next;
        Node(int k, int v) { key = k; value = v; }
    }

    private final int capacity;
    private final Map<Integer, Node> map = new HashMap<>();
    private final Node head = new Node(0, 0); // Dummy head (most recent side).
    private final Node tail = new Node(0, 0); // Dummy tail (least recent side).
    private final ReentrantLock lock = new ReentrantLock();

    public LRUCache(int capacity) {
        this.capacity = capacity;
        head.next = tail;
        tail.prev = head;
    }

    public int get(int key) {
        lock.lock();
        try {
            Node node = map.get(key);
            if (node == null) return -1; // Cache miss.
            moveToFront(node);           // Mark as recently used.
            return node.value;
        } finally {
            lock.unlock();
        }
    }

    public void put(int key, int value) {
        lock.lock();
        try {
            Node node = map.get(key);
            if (node != null) {
                node.value = value; // Update existing.
                moveToFront(node);
                return;
            }

            Node newNode = new Node(key, value);
            map.put(key, newNode);
            addAfterHead(newNode);

            if (map.size() > capacity) {
                Node lru = tail.prev; // Least recently used.
                remove(lru);
                map.remove(lru.key);
            }
        } finally {
            lock.unlock();
        }
    }

    private void moveToFront(Node node) {
        remove(node);
        addAfterHead(node);
    }

    private void addAfterHead(Node node) {
        node.next = head.next;
        node.prev = head;
        head.next.prev = node;
        head.next = node;
    }

    private void remove(Node node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }
}

/*
Example walkthrough:
cap=2
put(1,1) -> [1]
put(2,2) -> [2,1]
get(1)   -> returns 1, moves 1 to front => [1,2]
put(3,3) -> full, evict LRU key 2, insert 3 => [3,1]
get(2)   -> -1 (evicted)
*/`,
      notes: `get/put O(1) average. Space O(capacity). Lock makes it thread-safe but serializes operations.`,
      animation: {
        description: `LRU cache with capacity 2. Left side is most recently used. Dynamic row shows cache order.`,
        rows: [
          { label: "cache", values: ["-", "-"] },
          { label: "op", values: ["put", "get", "evict"] }
        ],
        steps: [
          { text: "Start with empty cache (capacity 2).", rowValues: { cache: ["-", "-"], op: ["-", "-", "-"] }, vars: { cap: "2", size: "0" } },
          { text: "put(1,1): insert key 1.", highlights: { cache: { current: [0] }, op: { current: [0] } }, rowValues: { cache: ["1", "-"], op: ["put(1,1)", "-", "-"] }, vars: { size: "1" } },
          { text: "put(2,2): insert key 2 at front; key 1 becomes least recent.", highlights: { cache: { current: [0], compare: [1] }, op: { current: [0] } }, rowValues: { cache: ["2", "1"], op: ["put(2,2)", "-", "-"] }, vars: { mostRecent: "2", lru: "1" } },
          { text: "get(1): hit. Move key 1 to front (most recent).", highlights: { cache: { leader: [0] }, op: { current: [1] } }, rowValues: { cache: ["1", "2"], op: ["-", "get(1)=1", "-"] }, vars: { mostRecent: "1", lru: "2" } },
          { text: "put(3,3): cache full, evict least recent key 2, then insert 3.", highlights: { cache: { current: [0], compare: [1] }, op: { current: [0, 2] } }, rowValues: { cache: ["3", "1"], op: ["put(3,3)", "-", "evict 2"] }, vars: { evicted: "2", mostRecent: "3" } },
          { text: "get(2): miss because key 2 was evicted.", highlights: { op: { compare: [1] } }, rowValues: { cache: ["3", "1"], op: ["-", "get(2)=-1", "-"] }, vars: { result: "-1", reason: "evicted" } }
        ]
      }
    },
    {
      id: "token-bucket-rate-limiter",
      title: "Implement a Rate Limiter using Token Bucket",
      topic: "System Design",
      difficulty: "Medium",
      problem: `Implement a token bucket rate limiter. The bucket has a capacity and refills tokens at a fixed rate. Each request consumes 1 token. If no token is available, reject the request.`,
      intuition: `Real-life analogy:
Imagine a bucket that gets 1 coin every second, up to 5 coins max. Every API request needs 1 coin. If bucket is empty, you must wait.

What problem it solves:
It protects systems from too many requests. It allows short bursts, but keeps a long-term average rate.

How it works (simple steps):
1. Start bucket with some tokens (up to capacity).
2. Refill tokens based on elapsed time: tokens += rate * elapsed.
3. Do not exceed capacity.
4. On request: if token available, remove 1 and allow; else reject.

Why this approach:
It is simple, fast (O(1)), and handles bursts better than a strict fixed window.

One thing to remember:
You must choose capacity and refill rate based on expected traffic; wrong values can block good users or allow overload.`,
      examples: [
        {
          input: `capacity=3, refill=1 token/sec; requests at t=0,t=0,t=0,t=0,t=1`,
          output: `allow, allow, allow, reject, allow`,
          explanation: `First 3 requests consume initial tokens. 4th is rejected. After 1 sec, 1 token refills so 5th is allowed.`
        }
      ],
      solution: `class TokenBucketRateLimiter {
    private final long capacity;        // Maximum tokens bucket can hold.
    private final double refillPerMillis; // Tokens added per millisecond.
    private double tokens;              // Current available tokens.
    private long lastRefillTimeMillis;  // Last time we refilled.

    public TokenBucketRateLimiter(long capacity, double refillPerSecond) {
        this.capacity = capacity;
        this.refillPerMillis = refillPerSecond / 1000.0;
        this.tokens = capacity; // Start full; common choice.
        this.lastRefillTimeMillis = System.currentTimeMillis();
    }

    public synchronized boolean allowRequest() {
        refill();

        if (tokens >= 1) {
            tokens -= 1; // Consume one token for this request.
            return true;
        }
        return false; // No token available: reject request.
    }

    private void refill() {
        long now = System.currentTimeMillis();
        long elapsed = now - lastRefillTimeMillis;
        if (elapsed <= 0) return;

        // Add tokens based on elapsed time.
        double tokensToAdd = elapsed * refillPerMillis;
        tokens = Math.min(capacity, tokens + tokensToAdd);
        lastRefillTimeMillis = now;
    }
}

/*
Example walkthrough:
capacity=3, refill=1 token/sec

t=0s: tokens=3
req1 -> tokens>=1, tokens=2, allow
req2 -> tokens>=1, tokens=1, allow
req3 -> tokens>=1, tokens=0, allow
req4 -> tokens<1, reject

t=1s: refill adds 1 token => tokens=1
req5 -> tokens>=1, tokens=0, allow
*/`,
      notes: `allowRequest is O(1). Space O(1). synchronized makes it thread-safe; for distributed systems, tokens are stored in Redis/shared store.`,
      animation: {
        description: `Token bucket: tokens refill over time. Each request consumes 1 token or gets rejected.`,
        rows: [
          { label: "bucket", values: ["T", "T", "T"] },
          { label: "request", values: ["R1", "R2", "R3", "R4", "R5"] }
        ],
        steps: [
          { text: "Start: bucket is full with 3 tokens. Capacity=3, refill=1/sec.", highlights: { bucket: { leader: [0, 1, 2] } }, rowValues: { bucket: ["T", "T", "T"], request: ["R1", "R2", "R3", "R4", "R5"] }, vars: { time: "0s", tokens: "3" } },
          { text: "R1 arrives: token available, consume 1 token. Request allowed.", highlights: { bucket: { compare: [2] }, request: { current: [0], leader: [0] } }, rowValues: { bucket: ["T", "T", "-"], request: ["ALLOW", "R2", "R3", "R4", "R5"] }, vars: { time: "0s", tokens: "2" } },
          { text: "R2 arrives: consume another token. Request allowed.", highlights: { bucket: { compare: [1] }, request: { current: [1], leader: [1] } }, rowValues: { bucket: ["T", "-", "-"], request: ["ALLOW", "ALLOW", "R3", "R4", "R5"] }, vars: { time: "0s", tokens: "1" } },
          { text: "R3 arrives: consume last token. Request allowed, bucket becomes empty.", highlights: { bucket: { compare: [0] }, request: { current: [2], leader: [2] } }, rowValues: { bucket: ["-", "-", "-"], request: ["ALLOW", "ALLOW", "ALLOW", "R4", "R5"] }, vars: { time: "0s", tokens: "0" } },
          { text: "R4 arrives at same time: no tokens left, so reject (fail fast).", highlights: { request: { current: [3], compare: [3] } }, rowValues: { bucket: ["-", "-", "-"], request: ["ALLOW", "ALLOW", "ALLOW", "REJECT", "R5"] }, vars: { time: "0s", tokens: "0", action: "reject" } },
          { text: "1 second passes. Refill adds 1 token (cannot exceed capacity).", highlights: { bucket: { leader: [0] } }, rowValues: { bucket: ["T", "-", "-"], request: ["ALLOW", "ALLOW", "ALLOW", "REJECT", "R5"] }, vars: { time: "1s", tokens: "1", refill: "+1" } },
          { text: "R5 arrives: token available now, consume it and allow.", highlights: { bucket: { compare: [0] }, request: { current: [4], leader: [4] } }, rowValues: { bucket: ["-", "-", "-"], request: ["ALLOW", "ALLOW", "ALLOW", "REJECT", "ALLOW"] }, vars: { time: "1s", tokens: "0" } }
        ]
      }
    },
    {
      id: "producer-consumer-blockingqueue",
      title: "Implement Producer-Consumer using BlockingQueue",
      topic: "System Design",
      difficulty: "Medium",
      problem: `Implement the Producer-Consumer pattern where producers add items to a shared buffer and consumers remove them. Use a blocking queue so producers wait when buffer is full and consumers wait when buffer is empty.`,
      intuition: `Real-life analogy:
Think of a food counter with limited space. Cooks (producers) place plates on counter. Waiters (consumers) pick plates up. If counter is full, cooks wait. If counter is empty, waiters wait.

What problem it solves:
Producers and consumers work at different speeds. Without coordination, you get overflow, empty reads, or messy thread bugs.

How it works (simple steps):
1. Create a bounded BlockingQueue (fixed capacity).
2. Producer calls put(item): waits automatically if queue is full.
3. Consumer calls take(): waits automatically if queue is empty.
4. Both work safely without manual wait/notify code.

Why this approach:
BlockingQueue handles waiting, waking, and thread safety for us. Code is simpler and safer.

One thing to remember:
Blocking means threads may wait; always plan shutdown/interrupt handling so program can stop cleanly.`,
      examples: [
        {
          input: `buffer capacity=2; producer puts A,B,C; consumer takes`,
          output: `A,B,C consumed in order`,
          explanation: `When buffer is full, producer waits. When item is taken, producer can put next item.`
        }
      ],
      solution: `import java.util.concurrent.ArrayBlockingQueue;
import java.util.concurrent.BlockingQueue;

class ProducerConsumerDemo {
    private final BlockingQueue<String> queue; // Shared bounded buffer.

    public ProducerConsumerDemo(int capacity) {
        this.queue = new ArrayBlockingQueue<>(capacity);
    }

    public void start() {
        Thread producer = new Thread(() -> {
            try {
                String[] items = {"A", "B", "C"};
                for (String item : items) {
                    queue.put(item); // Blocks if queue is full.
                    System.out.println("Produced: " + item);
                }
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt(); // Restore interrupt status.
            }
        }, "producer");

        Thread consumer = new Thread(() -> {
            try {
                for (int i = 0; i < 3; i++) {
                    String item = queue.take(); // Blocks if queue is empty.
                    System.out.println("Consumed: " + item);
                }
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }, "consumer");

        producer.start();
        consumer.start();
    }
}

/*
Example walkthrough:
capacity=2

queue=[]
producer put(A) -> queue=[A]
producer put(B) -> queue=[A,B] (full)
producer put(C) -> blocks because queue full
consumer take() -> gets A, queue=[B], producer unblocks
producer put(C) -> queue=[B,C]
consumer take() -> gets B
consumer take() -> gets C
*/`,
      notes: `put/take are thread-safe and blocking. Time depends on producer/consumer speed. Space O(capacity).`,
      animation: {
        description: `Bounded buffer between producer and consumer. Blocking happens when full or empty.`,
        rows: [
          { label: "buffer", values: ["-", "-"] },
          { label: "producer", values: ["idle"] },
          { label: "consumer", values: ["idle"] }
        ],
        steps: [
          { text: "Start with empty buffer (capacity 2).", rowValues: { buffer: ["-", "-"], producer: ["idle"], consumer: ["idle"] }, vars: { size: "0", cap: "2" } },
          { text: "Producer puts A. Buffer has space, so no blocking.", highlights: { buffer: { current: [0] }, producer: { current: [0] } }, rowValues: { buffer: ["A", "-"], producer: ["put A"], consumer: ["idle"] }, vars: { size: "1" } },
          { text: "Producer puts B. Buffer becomes full.", highlights: { buffer: { current: [1], leader: [0, 1] }, producer: { current: [0] } }, rowValues: { buffer: ["A", "B"], producer: ["put B"], consumer: ["idle"] }, vars: { size: "2", full: "true" } },
          { text: "Producer tries to put C, but buffer is full. Producer blocks/waits.", highlights: { buffer: { compare: [0, 1] }, producer: { compare: [0] } }, rowValues: { buffer: ["A", "B"], producer: ["waiting:C"], consumer: ["idle"] }, vars: { action: "producer blocked" } },
          { text: "Consumer takes A. Space opens up; producer can continue.", highlights: { buffer: { leader: [0] }, consumer: { current: [0] } }, rowValues: { buffer: ["B", "-"], producer: ["ready:C"], consumer: ["take A"] }, vars: { size: "1", consumed: "A" } },
          { text: "Producer puts C into free slot.", highlights: { buffer: { current: [1] }, producer: { current: [0] } }, rowValues: { buffer: ["B", "C"], producer: ["put C"], consumer: ["idle"] }, vars: { size: "2" } },
          { text: "Consumer takes B then C. Buffer becomes empty.", highlights: { buffer: { leader: [0, 1] }, consumer: { current: [0] } }, rowValues: { buffer: ["-", "-"], producer: ["done"], consumer: ["take B,C"] }, vars: { consumed: "A,B,C", size: "0" } }
        ]
      }
    }
,
    {
      id: "retry-exponential-backoff",
      title: "Implement Retry with exponential backoff",
      topic: "System Design",
      difficulty: "Medium",
      problem: `Implement a retry mechanism for a task that may fail temporarily. On each failure, wait before retrying. Increase wait time exponentially (backoff), up to a max delay and max attempts.`,
      intuition: `Real-life analogy:
If a phone call does not connect, you try again. You don't redial every millisecond; you wait a bit, then wait longer, then longer.

What problem it solves:
Temporary failures (network blip, busy service) often succeed later. Immediate repeated retries can overload the service.

How it works (simple steps):
1. Try the operation.
2. If it succeeds, return result.
3. If it fails and attempts remain, wait for a delay.
4. Increase delay exponentially (e.g., 1s, 2s, 4s), optionally cap it.
5. Stop when success or max attempts reached.

Why this approach:
It balances recovery from temporary failures with protecting the system from retry storms.

One thing to remember:
Only retry safe/temporary failures. For non-idempotent operations, use idempotency keys to avoid duplicate side effects.`,
      examples: [
        {
          input: `maxAttempts=4, baseDelay=100ms, factor=2; failures then success`,
          output: `Success on attempt 3`,
          explanation: `Attempt 1 fails (wait 100ms), attempt 2 fails (wait 200ms), attempt 3 succeeds.`
        }
      ],
      solution: `import java.util.Random;
import java.util.concurrent.Callable;

class RetryWithBackoff {
    private final int maxAttempts;
    private final long baseDelayMillis;
    private final long maxDelayMillis;
    private final double factor;
    private final Random random = new Random();

    public RetryWithBackoff(int maxAttempts, long baseDelayMillis, long maxDelayMillis, double factor) {
        this.maxAttempts = maxAttempts;
        this.baseDelayMillis = baseDelayMillis;
        this.maxDelayMillis = maxDelayMillis;
        this.factor = factor;
    }

    public <T> T execute(Callable<T> task) throws Exception {
        Exception lastError = null;
        long delay = baseDelayMillis;

        for (int attempt = 1; attempt <= maxAttempts; attempt++) {
            try {
                return task.call(); // Try the operation.
            } catch (Exception e) {
                lastError = e;

                // If no attempts left, throw the last error.
                if (attempt == maxAttempts) break;

                // Optional jitter avoids many clients retrying at same exact time.
                long jitter = random.nextInt(50);
                long sleepTime = Math.min(maxDelayMillis, delay) + jitter;
                Thread.sleep(sleepTime);

                // Exponential increase for next retry.
                delay = (long) (delay * factor);
            }
        }

        throw new RuntimeException("Operation failed after retries", lastError);
    }
}

/*
Example walkthrough:
maxAttempts=4, baseDelay=100ms, factor=2, maxDelay=1000ms

attempt 1: call fails -> wait ~100ms
attempt 2: call fails -> wait ~200ms
attempt 3: call succeeds -> return result

If all attempts fail, throw last exception.
*/`,
      notes: `Worst-case time includes sleeps + attempts. Use jitter and max delay in real systems. Retry only transient, safe operations.`,
      animation: {
        description: `Each failed attempt waits longer before retrying. Delay grows exponentially.`,
        rows: [
          { label: "attempt", values: ["A1", "A2", "A3", "A4"] },
          { label: "delay", values: ["100ms", "200ms", "400ms", "-"] }
        ],
        steps: [
          { text: "Attempt 1 runs immediately.", highlights: { attempt: { current: [0] } }, rowValues: { attempt: ["RUN", "A2", "A3", "A4"], delay: ["100ms", "200ms", "400ms", "-"] }, vars: { attempt: "1", result: "running" } },
          { text: "Attempt 1 fails due to temporary error. Wait 100ms before retry.", highlights: { attempt: { compare: [0] }, delay: { current: [0] } }, rowValues: { attempt: ["FAIL", "WAIT", "A3", "A4"], delay: ["100ms", "200ms", "400ms", "-"] }, vars: { attempt: "1", nextDelay: "100ms" } },
          { text: "Attempt 2 runs after backoff.", highlights: { attempt: { current: [1] } }, rowValues: { attempt: ["FAIL", "RUN", "A3", "A4"], delay: ["done", "200ms", "400ms", "-"] }, vars: { attempt: "2", result: "running" } },
          { text: "Attempt 2 fails again. Exponential backoff increases delay to 200ms.", highlights: { attempt: { compare: [1] }, delay: { current: [1] } }, rowValues: { attempt: ["FAIL", "FAIL", "WAIT", "A4"], delay: ["done", "200ms", "400ms", "-"] }, vars: { attempt: "2", nextDelay: "200ms" } },
          { text: "Attempt 3 runs and succeeds. No more retries needed.", highlights: { attempt: { leader: [2] } }, rowValues: { attempt: ["FAIL", "FAIL", "SUCCESS", "A4"], delay: ["done", "done", "-", "-"] }, vars: { attempt: "3", result: "success" } }
        ]
      }
    },
    {
      id: "concurrent-cache-ttl",
      title: "Implement a concurrent Cache with TTL",
      topic: "System Design",
      difficulty: "Medium",
      problem: `Implement a thread-safe cache where each entry has a TTL (time to live). Expired entries should not be returned. Support put, get, and cleanup of expired entries.`,
      intuition: `Real-life analogy:
Milk in a fridge has an expiry date. Even if it is still in fridge, you should not use it after expiry.

What problem it solves:
Caching improves speed, but old data can become wrong. TTL makes sure data is refreshed after some time.

How it works (simple steps):
1. Store value with expiry time: expiry = now + ttl.
2. On get, if key missing return miss.
3. If key exists but expired, remove/ignore it and return miss.
4. If not expired, return value.
5. Use concurrent map/locks so multiple threads can access safely.

Why this approach:
It gives fast reads while keeping data reasonably fresh.

One thing to remember:
TTL is a freshness trade-off: too short causes more recomputation, too long may serve stale data.`,
      examples: [
        {
          input: `put("A", value, ttl=5s), get at t=2s, get at t=6s`,
          output: `hit at t=2s, miss at t=6s`,
          explanation: `Entry expires after 5 seconds, so it is not returned after expiry.`
        }
      ],
      solution: `import java.util.concurrent.ConcurrentHashMap;

class TTLCache<K, V> {
    private static class Entry<V> {
        V value;
        long expiryMillis; // Time when this entry becomes invalid.
        Entry(V value, long expiryMillis) {
            this.value = value;
            this.expiryMillis = expiryMillis;
        }
    }

    private final ConcurrentHashMap<K, Entry<V>> map = new ConcurrentHashMap<>();

    public void put(K key, V value, long ttlMillis) {
        long expiry = System.currentTimeMillis() + ttlMillis;
        map.put(key, new Entry<>(value, expiry));
    }

    public V get(K key) {
        Entry<V> entry = map.get(key);
        if (entry == null) return null; // Miss: not present.

        // Lazy expiry check: remove if expired.
        if (System.currentTimeMillis() > entry.expiryMillis) {
            map.remove(key, entry);
            return null;
        }
        return entry.value; // Hit: fresh value.
    }

    public void cleanupExpired() {
        long now = System.currentTimeMillis();
        for (K key : map.keySet()) {
            Entry<V> entry = map.get(key);
            if (entry != null && now > entry.expiryMillis) {
                map.remove(key, entry);
            }
        }
    }
}

/*
Example walkthrough:
put("user:1", "Manmath", ttl=5000ms) at t=0
t=2000ms: get("user:1") -> not expired => "Manmath"
t=6000ms: get("user:1") -> expired => remove and return null
*/`,
      notes: `get/put average O(1). cleanupExpired O(n). ConcurrentHashMap helps thread safety; lazy expiry keeps reads simple.`,
      animation: {
        description: `Cache entries have expiry time. Expired entries are treated as misses.`,
        rows: [
          { label: "entry", values: ["user:1"] },
          { label: "status", values: ["empty"] }
        ],
        steps: [
          { text: "Cache starts empty.", rowValues: { entry: ["user:1"], status: ["empty"] }, vars: { time: "0s" } },
          { text: "put(user:1, Manmath, TTL=5s). Entry stored with expiry at 5s.", highlights: { entry: { current: [0] }, status: { leader: [0] } }, rowValues: { entry: ["user:1=Manmath"], status: ["fresh (exp 5s)"] }, vars: { time: "0s", ttl: "5s" } },
          { text: "get(user:1) at t=2s: entry is fresh, return value (cache hit).", highlights: { entry: { leader: [0] }, status: { leader: [0] } }, rowValues: { entry: ["user:1=Manmath"], status: ["HIT"] }, vars: { time: "2s", result: "Manmath" } },
          { text: "Time passes to t=6s. Entry has expired.", highlights: { entry: { compare: [0] }, status: { compare: [0] } }, rowValues: { entry: ["user:1=Manmath"], status: ["EXPIRED"] }, vars: { time: "6s", expired: "true" } },
          { text: "get(user:1) at t=6s: expired entry is removed/ignored, return miss.", highlights: { status: { compare: [0] } }, rowValues: { entry: ["-"], status: ["MISS"] }, vars: { time: "6s", result: "null" } }
        ]
      }
    }
,
    {
      id: "idempotency-key-mechanism",
      title: "Implement an Idempotency Key mechanism",
      topic: "System Design",
      difficulty: "Medium",
      problem: `Implement an idempotency key mechanism for create/payment-like requests. If the same idempotency key is received again, return the previously stored result instead of processing the request again.`,
      intuition: `Real-life analogy:
When you pay online, you get a receipt/transaction ID. If you click "Pay" again by mistake, the system should check the receipt and not charge you twice.

What problem it solves:
Networks can retry requests. Without idempotency, the same request can create duplicate orders/payments.

How it works (simple steps):
1. Client sends a unique idempotency key with request.
2. Server checks key store: new, in-progress, or completed.
3. If new: mark IN_PROGRESS, process request, save result as COMPLETED.
4. If completed: return saved result (no duplicate work).
5. If in-progress: wait or return conflict/processing response.

Why this approach:
It makes retries safe. Same key gives same final effect.

One thing to remember:
Keys should have expiry/cleanup, and request payload should match the original key to avoid misuse.`,
      examples: [
        {
          input: `POST /pay with key="K1" amount=500; same request retried with key="K1"`,
          output: `First: payment created. Second: same payment result returned`,
          explanation: `The second call does not create another payment because key K1 is already completed.`
        }
      ],
      solution: `import java.util.concurrent.ConcurrentHashMap;
import java.util.function.Supplier;

class IdempotencyService {
    enum Status { IN_PROGRESS, COMPLETED }

    private static class Record {
        Status status;
        String result; // Stored response/result for completed request.
        Record(Status status, String result) {
            this.status = status;
            this.result = result;
        }
    }

    private final ConcurrentHashMap<String, Record> store = new ConcurrentHashMap<>();

    public synchronized String execute(String key, Supplier<String> action) {
        Record existing = store.get(key);

        // If already completed, return previous result (safe retry).
        if (existing != null && existing.status == Status.COMPLETED) {
            return existing.result;
        }

        // If in progress, reject duplicate concurrent request.
        if (existing != null && existing.status == Status.IN_PROGRESS) {
            throw new RuntimeException("Request with same key is in progress");
        }

        // Mark key as in-progress before executing action.
        store.put(key, new Record(Status.IN_PROGRESS, null));

        try {
            String result = action.get(); // Process actual business operation once.
            store.put(key, new Record(Status.COMPLETED, result));
            return result;
        } catch (RuntimeException e) {
            // Remove in-progress marker so client can retry after failure.
            store.remove(key);
            throw e;
        }
    }
}

/*
Example walkthrough:
key="K1", action=createPayment(500)

1) Request arrives, key not found -> mark IN_PROGRESS
2) Payment processed -> store COMPLETED with result "payment#123"
3) Retry arrives with same key -> found COMPLETED, return "payment#123"
4) No second payment created.
*/`,
      notes: `Lookup/store O(1) average. In production, persist keys in DB/Redis with TTL and validate request body fingerprint.`,
      animation: {
        description: `Same idempotency key is processed once. Retries return stored result.`,
        rows: [
          { label: "key K1", values: ["NEW"] },
          { label: "request", values: ["R1", "R2"] }
        ],
        steps: [
          { text: "R1 arrives with key K1. Key is new.", highlights: { request: { current: [0] }, "key K1": { current: [0] } }, rowValues: { "key K1": ["NEW"], request: ["R1", "R2"] }, vars: { key: "K1" } },
          { text: "Server marks K1 as IN_PROGRESS and starts processing payment.", highlights: { request: { current: [0] }, "key K1": { compare: [0] } }, rowValues: { "key K1": ["IN_PROGRESS"], request: ["processing", "R2"] }, vars: { action: "create payment" } },
          { text: "Payment succeeds. Store result and mark K1 as COMPLETED.", highlights: { request: { leader: [0] }, "key K1": { leader: [0] } }, rowValues: { "key K1": ["COMPLETED"], request: ["payment#123", "R2"] }, vars: { storedResult: "payment#123" } },
          { text: "R2 retries with same key K1. Server finds COMPLETED record.", highlights: { request: { current: [1] }, "key K1": { leader: [0] } }, rowValues: { "key K1": ["COMPLETED"], request: ["payment#123", "retry"] }, vars: { lookup: "found" } },
          { text: "Server returns saved result. No duplicate payment is created.", highlights: { request: { leader: [1] }, "key K1": { leader: [0] } }, rowValues: { "key K1": ["COMPLETED"], request: ["payment#123", "payment#123"] }, vars: { duplicate: "avoided" } }
        ]
      }
    },
    {
      id: "simplified-message-broker",
      title: "Implement a simplified Message Broker",
      topic: "System Design",
      difficulty: "Medium",
      problem: `Implement a simplified in-memory message broker. Producers publish messages to a topic/queue. Consumers read messages in order. Support acknowledgment so processed messages are removed.`,
      intuition: `Real-life analogy:
A post office box: sender drops letters, receiver picks them up later. Sender and receiver don't need to be online at same time.

What problem it solves:
Direct service-to-service calls create tight coupling. A broker lets systems communicate asynchronously.

How it works (simple steps):
1. Producer publishes message to a topic queue.
2. Broker stores messages in order (FIFO).
3. Consumer polls/receives next message.
4. Consumer processes it and sends ACK (acknowledgment).
5. On ACK, broker removes message; if not ACKed, it can be retried (simplified).

Why this approach:
It decouples producer and consumer and smooths traffic spikes.

One thing to remember:
Real brokers handle durability, partitions, consumer groups, retries, and dead-letter queues; this is a simplified in-memory version.`,
      examples: [
        {
          input: `publish M1,M2; consumer reads M1 and ACKs; reads M2`,
          output: `M1 delivered then removed, M2 delivered`,
          explanation: `Messages are queued in order and removed after acknowledgment.`
        }
      ],
      solution: `import java.util.ArrayDeque;
import java.util.Queue;

class SimpleMessageBroker {
    private final Queue<String> queue = new ArrayDeque<>(); // FIFO message queue.
    private String inFlight = null; // Message currently delivered but not acknowledged.

    public synchronized void publish(String message) {
        queue.offer(message); // Producer adds message to broker.
    }

    public synchronized String consume() {
        if (inFlight != null) {
            // Simple behavior: only one in-flight message at a time.
            return inFlight;
        }
        inFlight = queue.poll(); // Deliver next message to consumer.
        return inFlight;
    }

    public synchronized void ack(String message) {
        // Remove message only when consumer confirms processing.
        if (inFlight != null && inFlight.equals(message)) {
            inFlight = null;
        }
    }

    public synchronized int size() {
        return queue.size() + (inFlight != null ? 1 : 0);
    }
}

/*
Example walkthrough:
publish("M1"), publish("M2") -> queue=[M1,M2]

consume() -> returns M1, inFlight=M1
ack("M1") -> inFlight=null, M1 removed
consume() -> returns M2, inFlight=M2
ack("M2") -> queue empty
*/`,
      notes: `publish/consume/ack O(1). In-memory only. Real brokers persist messages and support multiple consumers/topics.`,
      animation: {
        description: `Producer publishes to queue; consumer consumes and ACKs. ACK removes message.`,
        rows: [
          { label: "queue", values: ["-", "-", "-"] },
          { label: "consumer", values: ["idle"] }
        ],
        steps: [
          { text: "Broker starts empty.", rowValues: { queue: ["-", "-", "-"], consumer: ["idle"] }, vars: { size: "0" } },
          { text: "Producer publishes M1.", highlights: { queue: { current: [0] } }, rowValues: { queue: ["M1", "-", "-"], consumer: ["idle"] }, vars: { size: "1" } },
          { text: "Producer publishes M2. Queue keeps FIFO order.", highlights: { queue: { current: [1], leader: [0] } }, rowValues: { queue: ["M1", "M2", "-"], consumer: ["idle"] }, vars: { size: "2" } },
          { text: "Consumer consumes next message: M1 (in-flight, waiting for ACK).", highlights: { queue: { current: [0] }, consumer: { current: [0] } }, rowValues: { queue: ["M1(in-flight)", "M2", "-"], consumer: ["processing M1"] }, vars: { inFlight: "M1" } },
          { text: "Consumer ACKs M1. Broker removes it; M2 moves forward.", highlights: { queue: { leader: [0] }, consumer: { leader: [0] } }, rowValues: { queue: ["M2", "-", "-"], consumer: ["ACK M1"] }, vars: { acked: "M1", size: "1" } },
          { text: "Consumer consumes M2.", highlights: { queue: { current: [0] }, consumer: { current: [0] } }, rowValues: { queue: ["M2(in-flight)", "-", "-"], consumer: ["processing M2"] }, vars: { inFlight: "M2" } }
        ]
      }
    },
    {
      id: "distributed-lock-abstraction",
      title: "Implement a Distributed Lock abstraction",
      topic: "System Design",
      difficulty: "Hard",
      problem: `Implement a distributed lock abstraction. A client should be able to acquire a lock with a lease/TTL, renew it, and release it safely using an owner token. If the owner crashes, the lock should expire.`,
      intuition: `Real-life analogy:
Imagine a single bathroom key with a timer tag. Only the person holding the key can enter. If they forget to return it, the key becomes valid for others after timer expires.

What problem it solves:
In distributed systems, multiple servers may try to update the same resource at once. A lock ensures only one owner at a time.

How it works (simple steps):
1. Acquire lock with unique owner token and TTL (lease time).
2. If lock is free or expired, grant it to requester.
3. Owner renews lease if work is still running.
4. Owner releases lock using same token (safe release).
5. If owner crashes, TTL expires and lock becomes available.

Why this approach:
TTL prevents deadlocks from crashed owners; owner token prevents one client from releasing another client's lock.

One thing to remember:
Distributed locks are tricky in real systems (clock drift, network partitions). For critical correctness, use proven systems/algorithms carefully.`,
      examples: [
        {
          input: `A acquires lock (ttl=10s), B tries acquire, A releases, B acquires`,
          output: `B waits/fails until A releases or lock expires`,
          explanation: `Only one owner can hold the lock at a time; token ensures safe release.`
        }
      ],
      solution: `import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

class DistributedLockService {
    private static class LockEntry {
        String ownerToken;
        long expiresAtMillis;
        LockEntry(String ownerToken, long expiresAtMillis) {
            this.ownerToken = ownerToken;
            this.expiresAtMillis = expiresAtMillis;
        }
    }

    // In real distributed systems this map lives in Redis/DB, not local memory.
    private final ConcurrentHashMap<String, LockEntry> locks = new ConcurrentHashMap<>();

    public synchronized String tryAcquire(String resource, long ttlMillis) {
        long now = System.currentTimeMillis();
        LockEntry current = locks.get(resource);

        // Grant lock if free or expired.
        if (current == null || current.expiresAtMillis <= now) {
            String token = UUID.randomUUID().toString();
            locks.put(resource, new LockEntry(token, now + ttlMillis));
            return token; // Lock acquired.
        }
        return null; // Lock held by someone else.
    }

    public synchronized boolean renew(String resource, String ownerToken, long ttlMillis) {
        long now = System.currentTimeMillis();
        LockEntry current = locks.get(resource);
        if (current == null) return false;
        if (current.expiresAtMillis <= now) return false;
        if (!current.ownerToken.equals(ownerToken)) return false; // Not lock owner.

        current.expiresAtMillis = now + ttlMillis; // Extend lease.
        return true;
    }

    public synchronized boolean release(String resource, String ownerToken) {
        LockEntry current = locks.get(resource);
        if (current == null) return false;
        if (!current.ownerToken.equals(ownerToken)) return false; // Safe release check.

        locks.remove(resource);
        return true;
    }
}

/*
Example walkthrough:
resource="invoice:42", ttl=10s

A tryAcquire -> gets tokenA, lock expires at t+10
B tryAcquire -> returns null (lock busy)
A renew with tokenA -> expiry extended
A release with tokenA -> lock removed
B tryAcquire -> gets tokenB
*/`,
      notes: `Acquire/renew/release O(1) average. This is a local abstraction; real distributed locks need a shared store and careful failure handling.`,
      animation: {
        description: `Distributed lock with owner token and TTL. Only owner can renew/release; expiry prevents deadlock.`,
        rows: [
          { label: "lock", values: ["free"] },
          { label: "owner", values: ["-", "A", "B"] }
        ],
        steps: [
          { text: "Lock is free initially.", highlights: { lock: { leader: [0] }, owner: { current: [0] } }, rowValues: { lock: ["free"], owner: ["-", "A", "B"] }, vars: { resource: "invoice:42" } },
          { text: "Client A acquires lock with tokenA and TTL 10s.", highlights: { lock: { current: [0] }, owner: { leader: [1] } }, rowValues: { lock: ["locked(ttl=10s)"], owner: ["-", "A(tokenA)", "B"] }, vars: { owner: "A", ttl: "10s" } },
          { text: "Client B tries to acquire, but lock is owned by A. Request is rejected.", highlights: { lock: { compare: [0] }, owner: { compare: [2] } }, rowValues: { lock: ["locked(ttl=10s)"], owner: ["-", "A(tokenA)", "B:denied"] }, vars: { B: "wait/fail" } },
          { text: "A is still working, so it renews the lock before expiry.", highlights: { lock: { leader: [0] }, owner: { leader: [1] } }, rowValues: { lock: ["locked(ttl=10s renewed)"], owner: ["-", "A(tokenA)", "B"] }, vars: { action: "renew", owner: "A" } },
          { text: "A finishes and releases lock using tokenA. Lock becomes free.", highlights: { lock: { leader: [0] }, owner: { current: [0] } }, rowValues: { lock: ["free"], owner: ["-", "A released", "B"] }, vars: { releasedBy: "A" } },
          { text: "Now B acquires lock successfully with tokenB.", highlights: { lock: { current: [0] }, owner: { leader: [2] } }, rowValues: { lock: ["locked(ttl=10s)"], owner: ["-", "A", "B(tokenB)"] }, vars: { owner: "B", ttl: "10s" } }
        ]
      }
    }

  ]
};
