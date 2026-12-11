export const queueClass = {
    id: "queue",
    title: "Class 4 - Queue",
    questions: [
      {
        id: "stack-using-queue",
        title: "Stack using Queue",
        topic: "Queue",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/stack-using-queue/1",
        problem: `Implement a stack using queues. The stack has no fixed capacity and must support:

1 x -> push(x)
2    -> pop()
3    -> top()
4    -> size()

Only implement the stack operations; the driver code handles input and output.`,
        intuition: `Real-life analogy:
Imagine a single-file ticket queue where the person at the front is treated as the stack top.

How it works (make-push-costly):
1. Keep one queue and treat its front as the stack top.
2. push(x): add x to the back, then rotate all older elements from front to back. Now x is at the front.
3. pop(): remove from the front.
4. top(): read the front, or -1 if empty.
5. size(): return the queue size.

Why this works:
Rotating on push keeps the newest element at the front, so pop, top and size are immediate.`,
        examples: [
          {
            input: `queries = [[1,5], [1,3], [1,4], [3], [2], [4]]`,
            output: `[4, 2]`,
            explanation: `top() returns 4. After pop(), the stack contains 2 elements.`
          },
          {
            input: `queries = [[4], [3], [1,10], [3]]`,
            output: `[0, -1, 10]`,
            explanation: `Empty stack has size 0 and top -1; after pushing 10, top is 10.`
          }
        ],
        solution: `class myStack {
    Queue<Integer> q = new LinkedList<>();

    void push(int x) {
        int n = q.size(); // Number of existing elements.
        q.offer(x);      // New element enters at the back.

        // Rotate older elements so the newest one reaches the front.
        for (int i = 0; i < n; i++) {
            q.offer(q.poll());
        }
    }

    void pop() {
        if (!q.isEmpty()) q.poll(); // Front is the stack top.
    }

    int top() {
        return q.isEmpty() ? -1 : q.peek();
    }

    int size() {
        return q.size();
    }
}

/*
Example walkthrough:
queries = [[1,5],[1,3],[1,4],[3],[2],[4]]

push(5): q = [5]                 (front = top)
push(3): add 3 -> [5,3], rotate -> [3,5]
push(4): add 4 -> [3,5,4], rotate twice -> [4,3,5]
top():   front is 4 -> output 4
pop():   remove 4 -> [3,5]
size():  2 -> output 2

Output: [4,2]
*/`,
        notes: `Time: push O(n), pop/top/size O(1). Space: O(n). The newest element is kept at the queue front.`,
        animation: {
          description: `Front of the queue is the stack top. Push rotates older elements behind the new one.`,
          rows: [
            { label: `queue`, values: [4, 3, 5] }
          ],
          steps: [
            {
              text: `push(5): queue becomes [5]. Front is the top.`,
              highlights: { queue: { current: [0] } },
              rowValues: { queue: [5, `-`, `-`] },
              vars: { op: `push(5)`, queue: `[5]`, top: 5 }
            },
            {
              text: `push(3): add 3, then rotate 5 behind it -> [3,5].`,
              highlights: { queue: { current: [0] } },
              rowValues: { queue: [3, 5, `-`] },
              vars: { op: `push(3)`, queue: `[3,5]`, top: 3 }
            },
            {
              text: `push(4): add 4, rotate twice -> [4,3,5].`,
              highlights: { queue: { current: [0] } },
              rowValues: { queue: [4, 3, 5] },
              vars: { op: `push(4)`, queue: `[4,3,5]`, top: 4 }
            },
            {
              text: `top(): front is 4.`,
              highlights: { queue: { leader: [0] } },
              rowValues: { queue: [4, 3, 5] },
              vars: { op: `top()`, output: 4 }
            },
            {
              text: `pop(): remove front 4 -> [3,5].`,
              highlights: { queue: { compare: [0] } },
              rowValues: { queue: [3, 5, `-`] },
              vars: { op: `pop()`, queue: `[3,5]` }
            },
            {
              text: `size(): 2 elements remain.`,
              highlights: { queue: { leader: [0,1] } },
              rowValues: { queue: [3, 5, `-`] },
              vars: { op: `size()`, output: 2 }
            }
          ]
        }
      },
      {
        id: "reverse-first-k-of-queue",
        title: "Reverse First K of Queue",
        topic: "Queue",
        difficulty: "Easy",
        source: "https://www.geeksforgeeks.org/problems/reverse-first-k-elements-of-queue/1",
        problem: `Given an integer k and a queue of integers, reverse the order of the first k elements of the queue, leaving the other elements in the same relative order.

Only standard queue operations are allowed (enqueue, dequeue, size, front). If the queue has fewer than k elements, return it unchanged.`,
        intuition: `Real-life analogy:
Take the first k people out of a line into a narrow side lane (a stack). The last person to step into the lane comes out first, so that group comes back reversed. Then move everyone else to the back in their original order.

How it works:
1. Dequeue first k elements and push them onto a stack.
2. Pop from stack and enqueue back; the first k are now reversed at the rear.
3. Rotate the remaining (size-k) elements from front to back so they stay after the reversed group.`,
        examples: [
          {
            input: `q = [1, 2, 3, 4, 5], k = 3`,
            output: `[3, 2, 1, 4, 5]`,
            explanation: `First 3 elements become [3,2,1]; 4,5 keep their order.`
          },
          {
            input: `q = [4, 3, 2, 1], k = 4`,
            output: `[1, 2, 3, 4]`
          }
        ],
        solution: `class Solution {
    public Queue<Integer> reverseFirstK(Queue<Integer> q, int k) {
        if (q == null || k <= 0 || k > q.size()) return q;

        Stack<Integer> stack = new Stack<>();

        // Step 1: remove first k elements and push onto stack.
        for (int i = 0; i < k; i++) {
            stack.push(q.poll());
        }

        // Step 2: pop from stack back into queue (reversed order).
        while (!stack.isEmpty()) {
            q.offer(stack.pop());
        }

        // Step 3: move remaining elements to the back to preserve their order.
        int remaining = q.size() - k;
        for (int i = 0; i < remaining; i++) {
            q.offer(q.poll());
        }

        return q;
    }
}

/*
Example walkthrough:
q = [1,2,3,4,5], k = 3

Step 1 (dequeue k, push to stack):
  poll 1,2,3 -> stack [1,2,3] (top 3), q [4,5]

Step 2 (pop stack, enqueue):
  pop 3,2,1 -> q [4,5,3,2,1]

Step 3 (rotate remaining size-k = 2):
  move 4 to back -> [5,3,2,1,4]
  move 5 to back -> [3,2,1,4,5]

Output: [3,2,1,4,5]
*/`,
        notes: `Time: O(n), Space: O(k) for the stack.`,
        animation: {
          description: "Stack reverses first k; then rotate the rest to the back.",
          rows: [
            { label: "q", values: [1, 2, 3, 4, 5] }
          ],
          steps: [
            {
              text: "Start: q = [1,2,3,4,5], k = 3. First k are 1,2,3.",
              highlights: { q: { compare: [0, 1, 2] } },
              rowValues: { q: [1, 2, 3, 4, 5] },
              vars: { k: 3, stack: "[]", q: "[1,2,3,4,5]" }
            },
            {
              text: "Step 1: dequeue 1,2,3 and push to stack (top is 3). q has [4,5].",
              highlights: { q: { compare: [0, 1] } },
              rowValues: { q: [4, 5, "-", "-", "-"] },
              vars: { stack: "[1,2,3]", q: "[4,5]" }
            },
            {
              text: "Step 2: pop stack into q -> 3,2,1 enqueued. q is [4,5,3,2,1].",
              highlights: { q: { leader: [2, 3, 4] } },
              rowValues: { q: [4, 5, 3, 2, 1] },
              vars: { stack: "[]", q: "[4,5,3,2,1]" }
            },
            {
              text: "Step 3: rotate remaining 2 elements (4,5) to the back.",
              highlights: { q: { current: [0, 1] } },
              rowValues: { q: [3, 2, 1, 4, 5] },
              vars: { rotated: "4,5", result: "[3,2,1,4,5]" }
            }
          ]
        }
      },
      {
        id: "k-sized-subarray-maximum",
        title: "K Sized Subarray Maximum",
        topic: "Queue",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/maximum-of-all-subarrays-of-size-k3101/1",
        problem: `Given an array arr[] of positive integers and an integer k, find the maximum for each contiguous subarray of size k.

Return an array of these maximum values.`,
        intuition: `Real-life analogy:
Imagine a sliding window of k days on a price chart. You want the highest price in the window as it moves right by one day.

How it works (monotonic deque of indices):
1. Keep indices in a deque in decreasing order of values; front is always the window maximum.
2. Remove indices from the front that fall out of the window.
3. Remove smaller/equal values from the back (they can never be max while the new value is in the window).
4. Once the first window is formed (i >= k-1), record arr[deque front].`,
        examples: [
          {
            input: `arr = [1, 2, 3, 1, 4, 5, 2, 3, 6], k = 3`,
            output: `[3, 3, 4, 5, 5, 5, 6]`,
            explanation: `Window maxes: [1,2,3]=3, [2,3,1]=3, [3,1,4]=4, [1,4,5]=5, [4,5,2]=5, [5,2,3]=5, [2,3,6]=6.`
          },
          {
            input: `arr = [5, 1, 3, 4, 2], k = 1`,
            output: `[5, 1, 3, 4, 2]`
          }
        ],
        solution: `class Solution {
    public ArrayList<Integer> maxOfSubarrays(int[] arr, int k) {
        ArrayList<Integer> res = new ArrayList<>();
        Deque<Integer> dq = new ArrayDeque<>(); // indices, values decreasing

        for (int i = 0; i < arr.length; i++) {
            // Remove indices outside the current window.
            while (!dq.isEmpty() && dq.peekFirst() <= i - k) {
                dq.pollFirst();
            }

            // Remove smaller values; they can't be max while arr[i] is in window.
            while (!dq.isEmpty() && arr[dq.peekLast()] <= arr[i]) {
                dq.pollLast();
            }

            dq.offerLast(i);

            // Window of size k is ready.
            if (i >= k - 1) {
                res.add(arr[dq.peekFirst()]);
            }
        }

        return res;
    }
}

/*
Example walkthrough:
arr = [1,2,3,1,4,5,2,3,6], k = 3

i=0, val=1: dq [0]
i=1, val=2: pop 0 (1<=2), dq [1]
i=2, val=3: pop 1 (2<=3), dq [2], window ready -> max 3
i=3, val=1: dq [2,3], max 3
i=4, val=4: pop 3, pop 2, dq [4], max 4
i=5, val=5: pop 4, dq [5], max 5
i=6, val=2: dq [5,6], max 5
i=7, val=3: pop 6 (2<=3), dq [5,7], max 5
i=8, val=6: front 5 out of window, pop 7, pop 5, dq [8], max 6

Output: [3,3,4,5,5,5,6]
*/`,
        notes: `Time: O(n), Space: O(k). Each index enters and leaves the deque once.`,
        animation: {
          description: "Deque keeps candidate indices in decreasing value order; front is the window max.",
          rows: [
            { label: "arr", values: [1, 2, 3, 1, 4, 5, 2, 3, 6] },
            { label: "max", values: [3, 3, 4, 5, 5, 5, 6, "-", "-"] }
          ],
          steps: [
            {
              text: "i=0..2 build first window [1,2,3]. Smaller values removed; deque holds index 2 (value 3).",
              highlights: { arr: { leader: [2] }, max: { leader: [0] } },
              rowValues: { arr: [1, 2, 3, 1, 4, 5, 2, 3, 6], max: [3, "-", "-", "-", "-", "-", "-", "-", "-"] },
              vars: { window: "[1,2,3]", dequeIdx: "[2]", max: 3 }
            },
            {
              text: "i=3, val=1: 1 is smaller than 3, keep index 2. Window [2,3,1], max 3.",
              highlights: { arr: { current: [3], leader: [2] }, max: { leader: [1] } },
              rowValues: { arr: [1, 2, 3, 1, 4, 5, 2, 3, 6], max: [3, 3, "-", "-", "-", "-", "-", "-", "-"] },
              vars: { window: "[2,3,1]", dequeIdx: "[2,3]", max: 3 }
            },
            {
              text: "i=4, val=4: pop 3 and 2 (<=4). Window [3,1,4], max 4.",
              highlights: { arr: { current: [4], leader: [4] }, max: { leader: [2] } },
              rowValues: { arr: [1, 2, 3, 1, 4, 5, 2, 3, 6], max: [3, 3, 4, "-", "-", "-", "-", "-", "-"] },
              vars: { window: "[3,1,4]", dequeIdx: "[4]", max: 4 }
            },
            {
              text: "i=5, val=5: pop 4. Window [1,4,5], max 5.",
              highlights: { arr: { current: [5], leader: [5] }, max: { leader: [3] } },
              rowValues: { arr: [1, 2, 3, 1, 4, 5, 2, 3, 6], max: [3, 3, 4, 5, "-", "-", "-", "-", "-"] },
              vars: { window: "[1,4,5]", dequeIdx: "[5]", max: 5 }
            },
            {
              text: "i=6,7: 2 then 3 join but 5 stays max. Windows give 5,5.",
              highlights: { arr: { current: [6, 7], leader: [5] }, max: { leader: [4, 5] } },
              rowValues: { arr: [1, 2, 3, 1, 4, 5, 2, 3, 6], max: [3, 3, 4, 5, 5, 5, "-", "-", "-"] },
              vars: { dequeIdx: "[5,7]", max: 5 }
            },
            {
              text: "i=8, val=6: index 5 is out of window; 7 and 5 popped. Window [2,3,6], max 6.",
              highlights: { arr: { current: [8], leader: [8] }, max: { leader: [6] } },
              rowValues: { arr: [1, 2, 3, 1, 4, 5, 2, 3, 6], max: [3, 3, 4, 5, 5, 5, 6, "-", "-"] },
              vars: { window: "[2,3,6]", dequeIdx: "[8]", result: "[3,3,4,5,5,5,6]" }
            }
          ]
        }
      },
      {
        id: "generate-binary-numbers",
        title: "Generate Binary Numbers",
        topic: "Queue",
        difficulty: "Easy",
        source: "https://www.geeksforgeeks.org/problems/generate-binary-numbers-1587115620/1",
        problem: `Given a number n, generate binary representations of numbers from 1 to n as strings.`,
        intuition: `Real-life analogy:
Binary numbers grow like a family tree: from "1" you can make "10" and "11" by adding 0 or 1.

How it works (queue / BFS order):
1. Push "1" into a queue.
2. Repeat n times: remove front as the next answer.
3. Enqueue front+"0" and front+"1" (its two children in the binary tree).
This produces numbers in increasing order without converting decimals.`,
        examples: [
          {
            input: `n = 4`,
            output: `["1", "10", "11", "100"]`,
            explanation: `Binary numbers from 1 to 4 are 1, 10, 11, 100.`
          },
          {
            input: `n = 6`,
            output: `["1", "10", "11", "100", "101", "110"]`
          }
        ],
        solution: `class Solution {
    public ArrayList<String> generateBinary(int n) {
        ArrayList<String> res = new ArrayList<>();
        Queue<String> q = new LinkedList<>();

        q.offer("1"); // Start from the first binary number.

        for (int i = 0; i < n; i++) {
            String curr = q.poll(); // Next number in increasing order.
            res.add(curr);

            // Generate children: curr + "0" and curr + "1".
            q.offer(curr + "0");
            q.offer(curr + "1");
        }

        return res;
    }
}

/*
Example walkthrough:
n = 4

init: q = ["1"]
i=0: curr="1", res=["1"],     q=["10","11"]
i=1: curr="10", res=["1","10"], q=["11","100","101"]
i=2: curr="11", res=["1","10","11"], q=["100","101","110","111"]
i=3: curr="100", res=["1","10","11","100"]

Output: ["1","10","11","100"]
*/`,
        notes: `Time: O(n), Space: O(n) for the queue/result.`,
        animation: {
          description: "Pop front as answer, then push front+'0' and front+'1'.",
          rows: [
            { label: "res", values: ["1", "10", "11", "100", "-", "-"] }
          ],
          steps: [
            {
              text: "Start: q = [\"1\"].",
              highlights: { res: {} },
              rowValues: { res: ["-", "-", "-", "-", "-", "-"] },
              vars: { n: 4, q: "[1]", curr: "-" }
            },
            {
              text: "Pop \"1\" -> result. Push \"10\", \"11\".",
              highlights: { res: { leader: [0] } },
              rowValues: { res: ["1", "-", "-", "-", "-", "-"] },
              vars: { curr: "1", q: "[10,11]", res: "[1]" }
            },
            {
              text: "Pop \"10\" -> result. Push \"100\", \"101\".",
              highlights: { res: { leader: [0, 1] } },
              rowValues: { res: ["1", "10", "-", "-", "-", "-"] },
              vars: { curr: "10", q: "[11,100,101]", res: "[1,10]" }
            },
            {
              text: "Pop \"11\" -> result. Push \"110\", \"111\".",
              highlights: { res: { leader: [0, 1, 2] } },
              rowValues: { res: ["1", "10", "11", "-", "-", "-"] },
              vars: { curr: "11", q: "[100,101,110,111]", res: "[1,10,11]" }
            },
            {
              text: "Pop \"100\" -> result. n=4 reached.",
              highlights: { res: { leader: [0, 1, 2, 3] } },
              rowValues: { res: ["1", "10", "11", "100", "-", "-"] },
              vars: { curr: "100", result: "[1,10,11,100]" }
            }
          ]
        }
      }

    ],
    practiceQuestions: [
      {
        id: "queue-using-two-stacks",
        title: "Queue using Two Stacks",
        topic: "Queue",
        difficulty: "Easy",
        source: "https://www.geeksforgeeks.org/problems/queue-using-stack/1",
        problem: `Implement a queue using stacks. Supported operations:

1 x -> enqueue(x)
2    -> dequeue()
3    -> front()
4    -> size()

Only implement enqueue, dequeue, front and size; the driver code handles input and output.`,
        intuition: `Real-life analogy:
Use two stacks of plates. New plates go onto the first stack; when you need to serve the oldest plate, transfer everything to the second stack so the oldest one is on top.

How it works:
1. in stack: receives every enqueue(x).
2. out stack: serves dequeue() and front() from its top.
3. Only move elements from in to out when out is empty. This reverses their order once.
4. size() is the sum of both stack sizes.

Why transferring only when needed:
Each element moves from in to out at most once, so operations are efficient overall.`,
        examples: [
          {
            input: `queries = [[1,5], [1,3], [1,4], [3], [2], [4], [3]]`,
            output: `[5, 2, 3]`,
            explanation: `front is 5; after dequeue, size is 2 and the new front is 3.`
          },
          {
            input: `queries = [[3], [4], [1,10]]`,
            output: `[-1, 0]`,
            explanation: `Empty queue has front -1 and size 0; enqueue produces no output.`
          }
        ],
        solution: `class myQueue {
    Stack<Integer> in = new Stack<>();
    Stack<Integer> out = new Stack<>();

    void enqueue(int x) {
        in.push(x); // Newest element goes into the in stack.
    }

    // Move elements only when out is empty.
    private void moveIfNeeded() {
        if (!out.isEmpty()) return;
        while (!in.isEmpty()) {
            out.push(in.pop()); // Reversal puts the oldest element on top.
        }
    }

    void dequeue() {
        moveIfNeeded();
        if (!out.isEmpty()) out.pop();
    }

    int front() {
        moveIfNeeded();
        return out.isEmpty() ? -1 : out.peek();
    }

    int size() {
        return in.size() + out.size();
    }
}

/*
Example walkthrough:
queries = [[1,5],[1,3],[1,4],[3],[2],[4],[3]]

enqueue(5), enqueue(3), enqueue(4): in = [5,3,4], out = []
front(): out empty, transfer all -> out = [4,3,5] (top 5), answer 5
dequeue(): pop out top 5 -> out = [4,3]
size(): in.size() + out.size() = 0 + 2 = 2
front(): out top is 3, answer 3

Output: [5,2,3]
*/`,
        notes: `Time: enqueue O(1), dequeue/front amortized O(1) (worst O(n) during transfer), size O(1). Space: O(n).`,
        animation: {
          description: `Rightmost cell is the stack top; '-' means empty. Transfer only when out is empty.`,
          rows: [
            { label: `in`, values: [`-`, `-`, `-`] },
            { label: `out`, values: [`-`, `-`, `-`] }
          ],
          steps: [
            {
              text: `enqueue(5): push onto in.`,
              highlights: { in: { current: [0] } },
              rowValues: { in: [5, `-`, `-`], out: [`-`, `-`, `-`] },
              vars: { op: `enqueue(5)`, in: `[5]`, out: `[]` }
            },
            {
              text: `enqueue(3): push onto in.`,
              highlights: { in: { current: [1] } },
              rowValues: { in: [5, 3, `-`], out: [`-`, `-`, `-`] },
              vars: { op: `enqueue(3)`, in: `[5,3]`, out: `[]` }
            },
            {
              text: `enqueue(4): push onto in.`,
              highlights: { in: { current: [2] } },
              rowValues: { in: [5, 3, 4], out: [`-`, `-`, `-`] },
              vars: { op: `enqueue(4)`, in: `[5,3,4]`, out: `[]` }
            },
            {
              text: `front(): out is empty, transfer all from in to out. Front is 5.`,
              highlights: { out: { leader: [2] } },
              rowValues: { in: [`-`, `-`, `-`], out: [4, 3, 5] },
              vars: { op: `front()`, output: 5 }
            },
            {
              text: `dequeue(): pop out top 5; then size is 2 and front is 3.`,
              highlights: { out: { compare: [1] } },
              rowValues: { in: [`-`, `-`, `-`], out: [4, 3, `-`] },
              vars: { op: `dequeue() -> size() -> front()`, output: `[2, 3]` }
            }
          ]
        }
      },
      {
        id: "queue-reversal",
        title: "Queue Reversal",
        topic: "Queue",
        difficulty: "Easy",
        source: "https://www.geeksforgeeks.org/problems/queue-reversal/1",
        problem: `Given a queue q containing integer elements, reverse the queue.`,
        intuition: `Real-life analogy:
Take items from the front of a line and place each one onto a stack of plates. The first item ends up at the bottom and the last on top. Taking plates off the stack puts them back in reverse order.

How it works:
1. Dequeue every element from the queue and push it onto a stack.
2. Pop every element from the stack and enqueue it back.
Because a stack is LIFO, the queue order becomes reversed.`,
        examples: [
          {
            input: `q = [5, 10, 15, 20, 25]`,
            output: `[25, 20, 15, 10, 5]`,
            explanation: `After reversing, the queue becomes 25 20 15 10 5.`
          },
          {
            input: `q = [1, 2, 3, 4, 5]`,
            output: `[5, 4, 3, 2, 1]`
          }
        ],
        solution: `class Solution {
    public void reverseQueue(Queue<Integer> q) {
        Stack<Integer> stack = new Stack<>();

        // Move all elements from queue to stack.
        while (!q.isEmpty()) {
            stack.push(q.poll());
        }

        // Move back from stack to queue (reversed).
        while (!stack.isEmpty()) {
            q.offer(stack.pop());
        }
    }
}

/*
Example walkthrough:
q = [5,10,15,20,25]  (front is 5)

Queue -> Stack:
  poll 5,10,15,20,25 => stack [5,10,15,20,25] (top 25), q empty

Stack -> Queue:
  pop 25,20,15,10,5  => q [25,20,15,10,5]

Output: [25,20,15,10,5]
*/`,
        notes: `Time: O(n), Space: O(n) for the stack.`,
        animation: {
          description: "Queue -> stack reverses order; stack -> queue rebuilds it reversed.",
          rows: [
            { label: "q", values: [5, 10, 15, 20, 25] }
          ],
          steps: [
            {
              text: "Initial queue (front at left): [5,10,15,20,25].",
              highlights: { q: { leader: [0, 1, 2, 3, 4] } },
              rowValues: { q: [5, 10, 15, 20, 25] },
              vars: { stack: "[]", q: "[5,10,15,20,25]" }
            },
            {
              text: "Dequeue all into stack. Stack becomes [5,10,15,20,25] (top 25).",
              highlights: { q: { compare: [4] } },
              rowValues: { q: ["-", "-", "-", "-", "-"] },
              vars: { stack: "[5,10,15,20,25] (top 25)", q: "[]" }
            },
            {
              text: "Pop 25,20,15,10,5 back into queue.",
              highlights: { q: { leader: [0, 1, 2, 3, 4] } },
              rowValues: { q: [25, 20, 15, 10, 5] },
              vars: { stack: "[]", result: "[25,20,15,10,5]" }
            }
          ]
        }
      },
      {
        id: "longest-subarray-with-limited-pairwise-difference",
        title: "Longest Subarray With Limited Pairwise Difference",
        topic: "Queue",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/longest-bounded-difference-subarray/1",
        problem: `Given an array of positive integers arr[] and a non-negative integer x, find the longest subarray where the absolute difference between any two elements is not greater than x.

If multiple such subarrays exist, return the one that starts at the smallest index.`,
        intuition: `Real-life analogy:
You want the longest stretch of days where the highest and lowest temperature are within x degrees. As you extend the stretch, the range can only grow; if it becomes too wide, drop days from the left.

How it works (sliding window + two deques):
1. Keep a max-deque (decreasing) and a min-deque (increasing) for the current window.
2. Expand right end by adding arr[r].
3. While max - min > x, shrink from left (and remove indices that leave the window).
4. The window [l..r] is valid; track the longest one (smallest start on ties).`,
        examples: [
          {
            input: `arr = [8, 4, 5, 6, 7], x = 3`,
            output: `[4, 5, 6, 7]`,
            explanation: `In [4,5,6,7] the max-min difference is 3, which is within x.`
          },
          {
            input: `arr = [1, 10, 12, 13, 14], x = 2`,
            output: `[12, 13, 14]`,
            explanation: `The subarray [12,13,14] has no pair with difference greater than 2.`
          }
        ],
        solution: `class Solution {
    public ArrayList<Integer> longestSubarray(int[] arr, int x) {
        Deque<Integer> maxDq = new ArrayDeque<>(); // indices, decreasing values
        Deque<Integer> minDq = new ArrayDeque<>(); // indices, increasing values
        int l = 0, bestL = 0, bestR = 0;

        for (int r = 0; r < arr.length; r++) {
            // Add arr[r] to both deques.
            while (!maxDq.isEmpty() && arr[maxDq.peekLast()] <= arr[r]) maxDq.pollLast();
            while (!minDq.isEmpty() && arr[minDq.peekLast()] >= arr[r]) minDq.pollLast();
            maxDq.offerLast(r);
            minDq.offerLast(r);

            // Shrink window while difference exceeds x.
            while (arr[maxDq.peekFirst()] - arr[minDq.peekFirst()] > x) {
                if (maxDq.peekFirst() == l) maxDq.pollFirst();
                if (minDq.peekFirst() == l) minDq.pollFirst();
                l++;
            }

            // Update best window (longest; smallest start on tie).
            if (r - l > bestR - bestL) {
                bestL = l;
                bestR = r;
            }
        }

        ArrayList<Integer> ans = new ArrayList<>();
        for (int i = bestL; i <= bestR; i++) ans.add(arr[i]);
        return ans;
    }
}

/*
Example walkthrough:
arr = [8,4,5,6,7], x = 3

r=0 (8): window [8], max-min=0 ok. best [8]
r=1 (4): window [8,4], max-min=4 > 3 -> shrink l past 8 => window [4]. best [8]
r=2 (5): window [4,5], diff=1 ok. best [4,5]
r=3 (6): window [4,5,6], diff=2 ok. best [4,5,6]
r=4 (7): window [4,5,6,7], diff=3 ok. best [4,5,6,7]

Output: [4,5,6,7]
*/`,
        notes: `Time: O(n), Space: O(n). Each index is added/removed from each deque at most once.`,
        animation: {
          description: "Two deques track window min/max; shrink left when max-min > x.",
          rows: [
            { label: "arr", values: [8, 4, 5, 6, 7] }
          ],
          steps: [
            {
              text: "r=0, val=8: window [8], max-min=0 <= 3. best=[8].",
              highlights: { arr: { current: [0], leader: [0] } },
              rowValues: { arr: [8, 4, 5, 6, 7] },
              vars: { l: 0, r: 0, window: "[8]", "max-min": 0, best: "[8]" }
            },
            {
              text: "r=1, val=4: window [8,4], max-min=4 > 3. Shrink left past 8 -> window [4].",
              highlights: { arr: { current: [1], compare: [0] } },
              rowValues: { arr: [8, 4, 5, 6, 7] },
              vars: { l: 1, r: 1, window: "[4]", "max-min": 0, best: "[8]" }
            },
            {
              text: "r=2, val=5: window [4,5], diff=1. Best becomes [4,5].",
              highlights: { arr: { current: [2], leader: [1, 2] } },
              rowValues: { arr: [8, 4, 5, 6, 7] },
              vars: { l: 1, r: 2, window: "[4,5]", "max-min": 1, best: "[4,5]" }
            },
            {
              text: "r=3, val=6: window [4,5,6], diff=2. Best becomes [4,5,6].",
              highlights: { arr: { current: [3], leader: [1, 2, 3] } },
              rowValues: { arr: [8, 4, 5, 6, 7] },
              vars: { l: 1, r: 3, window: "[4,5,6]", "max-min": 2, best: "[4,5,6]" }
            },
            {
              text: "r=4, val=7: window [4,5,6,7], diff=3 <= 3. Best becomes [4,5,6,7].",
              highlights: { arr: { current: [4], leader: [1, 2, 3, 4] } },
              rowValues: { arr: [8, 4, 5, 6, 7] },
              vars: { l: 1, r: 4, window: "[4,5,6,7]", "max-min": 3, result: "[4,5,6,7]" }
            }
          ]
        }
      }
    ]
  }
;
