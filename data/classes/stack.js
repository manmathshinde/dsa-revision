export const stackClass = {
    id: "stack",
    title: "Class 3 - Stack",
    questions: [
      {
        id: "removing-consecutive-duplicates-2",
        title: "Removing Consecutive Duplicates - 2",
        topic: "Stack",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/removing-consecutive-duplicates-2-1587115621/1",
        problem: `Given a string s, repeatedly remove all adjacent duplicate character pairs until no such pairs remain.
Return the resulting string, or "-1" if the string becomes empty.`,
        examples: [
          {
            input: `s = "aaabbaaccd"`,
            output: `"ad"`,
            explanation: `Remove "aa" -> "abbaaccd", remove "bb" -> "aaaccd", remove "aa" -> "accd", remove "cc" -> "ad".`
          },
          {
            input: `s = "aaaa"`,
            output: `"-1"`,
            explanation: `Remove "aa" -> "aa", remove "aa" -> empty string.`
          }
        ],
        solution: `class Solution {
    public static String removePair(String s) {
        // Java Stack stores characters that survive after adjacent duplicate removals.
        Stack<Character> stack = new Stack<>();

        // Process each character one by one from left to right.
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i); // Current character.

            // If stack top is same as current character, they form an adjacent duplicate pair.
            if (!stack.isEmpty() && stack.peek() == ch) {
                stack.pop(); // Pop: remove the matched top and drop current char (pair removed).
            } else {
                stack.push(ch); // Push: keep character for future checks.
            }
        }

        // If stack becomes empty, all characters were removed in pairs.
        if (stack.isEmpty()) {
            return "-1";
        }

        // Build result from bottom to top of stack (original left-to-right order).
        StringBuilder result = new StringBuilder();
        for (char c : stack) {
            result.append(c);
        }

        return result.toString();
    }
}

/*
Example walkthrough:
Input: s = "aaabbaaccd"

Initial: stack = []

i=0, ch='a', stack=[]         -> empty, push 'a'         => [a]
i=1, ch='a', top='a' == 'a'   -> match, pop pair         => []
i=2, ch='a', stack=[]         -> empty, push 'a'         => [a]
i=3, ch='b', top='a' != 'b'   -> push 'b'                => [a, b]
i=4, ch='b', top='b' == 'b'   -> match, pop pair         => [a]
i=5, ch='a', top='a' == 'a'   -> match, pop pair         => []
i=6, ch='a', stack=[]         -> empty, push 'a'         => [a]
i=7, ch='c', top='a' != 'c'   -> push 'c'                => [a, c]
i=8, ch='c', top='c' == 'c'   -> match, pop pair         => [a]
i=9, ch='d', top='a' != 'd'   -> push 'd'                => [a, d]

End of string, stack is not empty.
Build result from bottom to top: "ad"
Output: "ad"
*/`,
        notes: `Time: O(n), Space: O(n). Uses Java Stack<Character> to remove adjacent duplicate pairs. Replace with your own solution if needed.`,
        animation: {
          description: `Use Java Stack<Character>: check stack.peek() against current char. Same char -> pop pair; different/empty -> push. (example: abbac)`,
          rows: [
            {
              label: `in`,
              values: [`a`, `b`, `b`, `a`, `c`]
            }
          ],
          steps: [
            {
              text: `ch='a': stack is empty, so push 'a'.`,
              highlights: {
                in: {
                  current: [0]
                }
              },
              vars: {
                ch: `a`,
                top: `empty`,
                action: `push`,
                stack: `[a]`
              }
            },
            {
              text: `ch='b': top is 'a', different from 'b', so push 'b'.`,
              highlights: {
                in: {
                  current: [1]
                }
              },
              vars: {
                ch: `b`,
                top: `a`,
                action: `push`,
                stack: `[a, b]`
              }
            },
            {
              text: `ch='b': top is 'b', same as current, so pop pair (pop top, skip ch).`,
              highlights: {
                in: {
                  current: [2]
                }
              },
              vars: {
                ch: `b`,
                top: `b`,
                action: `pop pair`,
                stack: `[a]`
              }
            },
            {
              text: `ch='a': top is 'a', same as current, so pop pair. Stack becomes empty.`,
              highlights: {
                in: {
                  current: [3]
                }
              },
              vars: {
                ch: `a`,
                top: `a`,
                action: `pop pair`,
                stack: `[]`
              }
            },
            {
              text: `ch='c': stack is empty, so push 'c'. End: build result from stack bottom-to-top => "c".`,
              highlights: {
                in: {
                  current: [4]
                }
              },
              vars: {
                ch: `c`,
                top: `empty`,
                action: `push`,
                stack: `[c]`,
                result: `"c"`
              }
            }
          ]
        }
      },
      {
        id: "next-greater-element",
        title: "Next Greater Element",
        topic: "Stack",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/next-larger-element-1587115620/1",
        problem: `Given an array arr[] of integers, find the Next Greater Element for each element.
The Next Greater Element for an element x is the first greater element on the right side of x in the array.
If it does not exist, return -1 for that element.`,
        examples: [
          {
            input: `arr = [1, 3, 2, 4]`,
            output: `[3, 4, 4, -1]`
          },
          {
            input: `arr = [6, 8, 0, 1, 3]`,
            output: `[8, -1, 1, 3, -1]`
          }
        ],
        solution: `class Solution {
    public ArrayList<Integer> nextLargerElement(int[] arr) {
        int n = arr.length;
        int[] res = new int[n];              // Stores answer for each index.
        Stack<Integer> stack = new Stack<>(); // Monotonic stack holding useful candidates on the right.

        // Traverse from right to left because next greater element is on the right side.
        for (int i = n - 1; i >= 0; i--) {
            // Remove elements that are smaller/equal, they cannot be "greater" for arr[i].
            while (!stack.isEmpty() && stack.peek() <= arr[i]) {
                stack.pop();
            }

            // If stack is empty, no greater element exists on right; otherwise top is next greater.
            res[i] = stack.isEmpty() ? -1 : stack.peek();

            // Push current element as a candidate for elements to the left.
            stack.push(arr[i]);
        }

        // Convert int[] to ArrayList<Integer> as required by common GFG signature.
        ArrayList<Integer> ans = new ArrayList<>();
        for (int val : res) {
            ans.add(val);
        }
        return ans;
    }
}

/*
Example walkthrough:
Input: arr = [1, 3, 2, 4]

Initial: res = [?, ?, ?, ?], stack = []

i=3, arr[3]=4:
  stack empty -> res[3] = -1
  push 4      -> stack = [4]

i=2, arr[2]=2:
  top 4 > 2   -> res[2] = 4
  push 2      -> stack = [4, 2] (top is 2)

i=1, arr[1]=3:
  top 2 <= 3  -> pop 2, stack = [4]
  top 4 > 3   -> res[1] = 4
  push 3      -> stack = [4, 3]

i=0, arr[0]=1:
  top 3 > 1   -> res[0] = 3
  push 1      -> stack = [4, 3, 1]

Final res: [3, 4, 4, -1]
Output: [3, 4, 4, -1]
*/`,
        notes: `Time: O(n), Space: O(n). Monotonic stack, traversed right to left. Replace with your own solution if needed.`,
        animation: {
          description: `Traverse right to left; pop smaller/equal elements from stack.`,
          rows: [
            {
              label: `arr`,
              values: [1, 3, 2, 4]
            },
            {
              label: `res`,
              values: [3, 4, 4, -1]
            }
          ],
          steps: [
            {
              text: `i=3, arr[3]=4: stack empty -> res[3]=-1, push 4.`,
              highlights: {
                arr: {
                  current: [3]
                },
                res: {
                  leader: [3]
                }
              },
              vars: {
                i: 3,
                "arr[i]": 4,
                stack: `[4]`,
                "res[3]": -1
              }
            },
            {
              text: `i=2, arr[2]=2: top 4>2 -> res[2]=4, push 2.`,
              highlights: {
                arr: {
                  current: [2]
                },
                res: {
                  leader: [2, 3]
                }
              },
              vars: {
                i: 2,
                "arr[i]": 2,
                stack: `[4,2]`,
                "res[2]": 4
              }
            },
            {
              text: `i=1, arr[1]=3: pop 2 (<=3), top 4>3 -> res[1]=4, push 3.`,
              highlights: {
                arr: {
                  current: [1]
                },
                res: {
                  leader: [1, 2, 3]
                }
              },
              vars: {
                i: 1,
                "arr[i]": 3,
                stack: `[4,3]`,
                "res[1]": 4
              }
            },
            {
              text: `i=0, arr[0]=1: top 3>1 -> res[0]=3, push 1.`,
              highlights: {
                arr: {
                  current: [0]
                },
                res: {
                  leader: [0, 1, 2, 3]
                }
              },
              vars: {
                i: 0,
                "arr[i]": 1,
                stack: `[4,3,1]`,
                "res[0]": 3
              }
            },
            {
              text: `Done. Next greater elements are [3,4,4,-1].`,
              highlights: {
                arr: {
                  leader: [0, 1, 2, 3]
                },
                res: {
                  leader: [0, 1, 2, 3]
                }
              },
              vars: {
                result: `[3,4,4,-1]`
              }
            }
          ]
        }
      },
      {
        id: "reverse-a-string-using-stack",
        title: "Reverse a String using Stack",
        topic: "Stack",
        difficulty: "Easy",
        source: "https://www.geeksforgeeks.org/problems/reverse-a-string-using-stack/1",
        problem: `Given a string S, reverse the string using a stack.`,
        examples: [
          {
            input: `S = "GeeksforGeeks"`,
            output: `"skeeGrofskeeG"`
          }
        ],
        solution: `class Solution {
    public String reverse(String S) {
        Stack<Character> stack = new Stack<>();

        // Push every character onto stack.
        // Last pushed character will be popped first (LIFO).
        for (int i = 0; i < S.length(); i++) {
            stack.push(S.charAt(i));
        }

        StringBuilder reversed = new StringBuilder();

        // Pop characters until stack is empty to get reverse order.
        while (!stack.isEmpty()) {
            reversed.append(stack.pop());
        }

        return reversed.toString();
    }
}

/*
Example walkthrough:
Input: S = "Geeks"

Push phase (left to right):
  push 'G' -> [G]
  push 'e' -> [G, e]
  push 'e' -> [G, e, e]
  push 'k' -> [G, e, e, k]
  push 's' -> [G, e, e, k, s]   (top is 's')

Pop phase:
  pop 's' -> "s"
  pop 'k' -> "sk"
  pop 'e' -> "ske"
  pop 'e' -> "skee"
  pop 'G' -> "skeeG"

Output: "skeeG"
*/`,
        notes: `Time: O(n), Space: O(n). Stack LIFO gives reverse order. Replace with your own solution if needed.`,
        animation: {
          description: `Push chars onto stack, then pop to reverse (LIFO).`,
          rows: [
            {
              label: `in`,
              values: [`G`, `e`, `e`, `k`, `s`]
            },
            {
              label: `out`,
              values: [`s`, `k`, `e`, `e`, `G`]
            }
          ],
          steps: [
            {
              text: `Push all chars: G,e,e,k,s. Stack top is 's'.`,
              highlights: {
                in: {
                  leader: [0, 1, 2, 3, 4]
                }
              },
              vars: {
                stack: `[G,e,e,k,s]`,
                phase: `push done`
              }
            },
            {
              text: `Pop 's' -> out gets 's'.`,
              highlights: {
                in: {
                  compare: [4]
                },
                out: {
                  leader: [0]
                }
              },
              vars: {
                popped: `s`,
                out: `s`
              }
            },
            {
              text: `Pop 'k' -> out gets 'sk'.`,
              highlights: {
                in: {
                  compare: [3]
                },
                out: {
                  leader: [0, 1]
                }
              },
              vars: {
                popped: `k`,
                out: `sk`
              }
            },
            {
              text: `Pop 'e' -> out gets 'ske'.`,
              highlights: {
                in: {
                  compare: [2]
                },
                out: {
                  leader: [0, 1, 2]
                }
              },
              vars: {
                popped: `e`,
                out: `ske`
              }
            },
            {
              text: `Pop 'e','G' -> out becomes 'skeeG'.`,
              highlights: {
                out: {
                  leader: [0, 1, 2, 3, 4]
                }
              },
              vars: {
                popped: `e,G`,
                result: `"skeeG"`
              }
            }
          ]
        }
      },
      {
        id: "parenthesis-checker",
        title: "Parenthesis Checker",
        topic: "Stack",
        difficulty: "Easy",
        source: "https://www.geeksforgeeks.org/problems/parenthesis-checker2744/1",
        problem: `Given a string s containing only the characters '(', ')', '{', '}', '[' and ']', determine whether the expression is balanced.

An expression is balanced if every opening bracket has a matching closing bracket of the same type, and brackets are closed in the correct order.`,
        intuition: `Real-life analogy:
Think of stacking boxes. You can only remove the box most recently placed on top.

How it works:
1. Read the string left to right.
2. Push every opening bracket onto a stack.
3. For a closing bracket, the stack must not be empty and its top must be the matching opening bracket; otherwise the expression is invalid.
4. At the end, the stack must be empty.`,
        examples: [
          {
            input: `s = "[{()}]"`,
            output: `true`,
            explanation: `All brackets open and close in the correct nested order.`
          },
          {
            input: `s = "([]"`,
            output: `false`,
            explanation: `The final ')' is missing.`
          },
          {
            input: `s = "([{]})"`,
            output: `false`,
            explanation: `']' appears before '}', so the order is wrong.`
          }
        ],
        solution: `class Solution {
    public boolean isBalanced(String s) {
        Stack<Character> stack = new Stack<>();

        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);

            // Opening bracket: remember it.
            if (ch == '(' || ch == '{' || ch == '[') {
                stack.push(ch);
            } else {
                // Closing bracket: need a matching top.
                if (stack.isEmpty()) return false;

                char open = stack.pop();
                if (!matches(open, ch)) return false;
            }
        }

        // Balanced only if nothing is left unmatched.
        return stack.isEmpty();
    }

    private boolean matches(char open, char close) {
        return (open == '(' && close == ')')
            || (open == '{' && close == '}')
            || (open == '[' && close == ']');
    }
}

/*
Example walkthrough:
Input: s = "([{]})"

'(' -> push                  => stack [ ( ]
'[' -> push                  => stack [ (, [ ]
'{' -> push                  => stack [ (, [, { ]
']' -> top is '{', needs '[' -> mismatch, return false

Output: false
*/`,
        notes: `Time: O(n), Space: O(n). One pass with a stack of unmatched opening brackets.`,
        animation: {
          description: `Push openings; each closing must match the stack top.`,
          rows: [
            { label: `s`, values: [`(`, `[`, `{`, `]`, `}`, `)`] }
          ],
          steps: [
            {
              text: `'(': push. Stack is [ ( ].`,
              highlights: { s: { current: [0] } },
              vars: { ch: `(`, stack: `[ ( ]`, valid: `true` }
            },
            {
              text: `'[': push. Stack is [ (, [ ].`,
              highlights: { s: { current: [1] } },
              vars: { ch: `[`, stack: `[ (, [ ]`, valid: `true` }
            },
            {
              text: `'{': push. Stack is [ (, [, { ].`,
              highlights: { s: { current: [2] } },
              vars: { ch: `{`, stack: `[ (, [, { ]`, valid: `true` }
            },
            {
              text: `']': top is '{', but ']' needs '['. Mismatch, so the answer is false.`,
              highlights: { s: { current: [3], compare: [2] } },
              vars: { ch: `]`, top: `{`, valid: `false` }
            }
          ]
        }
      },
      {
        id: "stock-span",
        title: "Stock Span",
        topic: "Stack",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/stock-span-problem-1587115621/1",
        problem: `Given an array arr[] of daily stock prices, find the span for each day.

The span on day i is the number of consecutive days ending at i for which the price is less than or equal to arr[i].`,
        intuition: `Real-life analogy:
Look left from today's price and count how many recent days had a price no higher than today's, stopping at the first higher price.

How it works:
1. Keep a decreasing stack of indices, not prices.
2. For day i, pop indices whose prices are less than or equal to arr[i]; those days are included in today's span.
3. If the stack becomes empty, the span is i + 1. Otherwise it is i - stack.peek().
4. Push i as a candidate for future days.`,
        examples: [
          {
            input: `arr = [100, 80, 90, 120]`,
            output: `[1, 1, 2, 4]`,
            explanation: `120 is higher than all previous prices, so its span is 4.`
          },
          {
            input: `arr = [10, 4, 5, 90, 120, 80]`,
            output: `[1, 1, 2, 4, 5, 1]`
          }
        ],
        solution: `class Solution {
    public ArrayList<Integer> calculateSpan(int[] arr) {
        Stack<Integer> stack = new Stack<>(); // Indices with decreasing prices.
        ArrayList<Integer> span = new ArrayList<>();

        for (int i = 0; i < arr.length; i++) {
            // Pop all days with price <= today's price.
            while (!stack.isEmpty() && arr[stack.peek()] <= arr[i]) {
                stack.pop();
            }

            // No higher price on the left -> span is i+1.
            // Otherwise nearest higher price is at stack.peek().
            int s = stack.isEmpty() ? i + 1 : i - stack.peek();
            span.add(s);

            stack.push(i); // Today is a candidate for future days.
        }

        return span;
    }
}

/*
Example walkthrough:
arr = [100,80,90,120]

i=0, price=100: stack empty     -> span=1, push 0 => [0]
i=1, price=80:  100 > 80        -> span=1, push 1 => [0,1]
i=2, price=90:  pop 1 (80<=90), top 0 (100>90) -> span=2-0=2, push 2
i=3, price=120: pop 2 and 0, stack empty -> span=4, push 3

Output: [1,1,2,4]
*/`,
        notes: `Time: O(n), Space: O(n). Each index is pushed and popped at most once.`,
        animation: {
          description: `Decreasing stack of indices; span = i - nearest higher index, or i+1 if none.`,
          rows: [
            { label: `arr`, values: [100, 80, 90, 120] },
            { label: `span`, values: [1, 1, 2, 4] }
          ],
          steps: [
            {
              text: `i=0, price 100: stack empty, span=1. Push index 0.`,
              highlights: { arr: { current: [0] }, span: { leader: [0] } },
              vars: { i: 0, stack: `[0]`, span: 1 }
            },
            {
              text: `i=1, price 80: 100 > 80, span=1. Push index 1.`,
              highlights: { arr: { current: [1] }, span: { leader: [1] } },
              vars: { i: 1, stack: `[0,1]`, span: 1 }
            },
            {
              text: `i=2, price 90: pop index 1 (80<=90). Nearest higher is index 0, span=2-0=2.`,
              highlights: { arr: { current: [2], compare: [1] }, span: { leader: [2] } },
              vars: { i: 2, popped: `1`, stack: `[0,2]`, span: 2 }
            },
            {
              text: `i=3, price 120: pop 2 and 0. Stack empty, span=4.`,
              highlights: { arr: { current: [3], compare: [0,2] }, span: { leader: [0,1,2,3] } },
              vars: { i: 3, popped: `2,0`, stack: `[3]`, result: `[1,1,2,4]` }
            }
          ]
        }

      }
    ],
    practiceQuestions: [
      {
        id: "previous-greater-element",
        title: "Previous Greater Element",
        topic: "Stack",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/previous-greater-element/1",
        problem: `Given an array arr[], find the Previous Greater Element for every element.
The Previous Greater Element of arr[i] is the first element to its left that is strictly greater than arr[i].
If no such element exists, return -1 for that position.`,
        intuition: `Real-life analogy:
Stand in a queue and look to your left for the first person taller than you before anyone blocks the view.

How it works (simple steps):
1. Scan from left to right.
2. Keep a decreasing stack of values that could still be the previous greater element for someone on the right.
3. Before answering the current value, pop everything smaller than or equal to it. Those values cannot be "strictly greater" for the current value or any later value at least as large.
4. The stack top is the answer, or -1 if the stack is empty.

Why this works:
The stack keeps only useful candidates in decreasing order, so each element is pushed once and popped at most once.`,
        examples: [
          {
            input: `arr = [10, 4, 2, 20, 40, 12, 30]`,
            output: `[-1, 10, 4, -1, -1, 40, 40]`,
            explanation: `For 12, the nearest greater value on the left is 40. The 20 was popped because 40 is bigger and closer.`
          },
          {
            input: `arr = [10, 20, 30, 40]`,
            output: `[-1, -1, -1, -1]`,
            explanation: `Each element is larger than everything on its left.`
          }
        ],
        solution: `class Solution {
    public ArrayList<Integer> preGreaterEle(int[] arr) {
        Stack<Integer> stack = new Stack<>(); // Decreasing stack of useful candidates.
        ArrayList<Integer> ans = new ArrayList<>();

        for (int x : arr) {
            // Remove values that are not strictly greater than x.
            while (!stack.isEmpty() && stack.peek() <= x) {
                stack.pop();
            }

            // Stack top is the nearest greater value on the left, if any.
            ans.add(stack.isEmpty() ? -1 : stack.peek());

            // Current value is a candidate for elements on the right.
            stack.push(x);
        }

        return ans;
    }
}

/*
Example walkthrough:
Input: arr = [10,4,2,20,40,12,30]

x=10: stack empty        -> -1,  push 10 => [10]
x=4:  top 10 > 4         -> 10,  push 4  => [10,4]
x=2:  top 4 > 2          -> 4,   push 2  => [10,4,2]
x=20: pop 2,4,10         -> -1,  push 20 => [20]
x=40: pop 20             -> -1,  push 40 => [40]
x=12: top 40 > 12        -> 40,  push 12 => [40,12]
x=30: pop 12, top 40 > 30-> 40,  push 30 => [40,30]

Output: [-1,10,4,-1,-1,40,40]
*/`,
        notes: `Time: O(n), Space: O(n). Monotonic decreasing stack scanned left to right; pop while top <= current.`,
        animation: {
          description: `Left-to-right scan: pop smaller/equal values, then the stack top is the previous greater element.`,
          rows: [
            { label: `arr`, values: [10, 4, 2, 20, 40, 12, 30] },
            { label: `res`, values: [-1, 10, 4, -1, -1, 40, 40] }
          ],
          steps: [
            {
              text: `x=10: stack is empty, so answer is -1. Push 10.`,
              highlights: { arr: { current: [0] }, res: { leader: [0] } },
              vars: { current: 10, stack: `[10]`, answer: -1 }
            },
            {
              text: `x=4: top 10 > 4, so answer is 10. Push 4.`,
              highlights: { arr: { current: [1] }, res: { leader: [1] } },
              vars: { current: 4, stack: `[10,4]`, answer: 10 }
            },
            {
              text: `x=2: top 4 > 2, so answer is 4. Push 2.`,
              highlights: { arr: { current: [2] }, res: { leader: [2] } },
              vars: { current: 2, stack: `[10,4,2]`, answer: 4 }
            },
            {
              text: `x=20: pop 2, 4 and 10. Stack is empty, so answer is -1. Push 20.`,
              highlights: { arr: { current: [3] }, res: { leader: [3] } },
              vars: { current: 20, popped: `2,4,10`, stack: `[20]`, answer: -1 }
            },
            {
              text: `x=40: pop 20, stack empty, answer -1. Then 12 gets 40 and 30 gets 40.`,
              highlights: { arr: { current: [4,5,6] }, res: { leader: [4,5,6] } },
              vars: { stack: `[40,30]`, result: `[-1,10,4,-1,-1,40,40]` }
            }
          ]
        }
      },
      {
        id: "next-smaller-element",
        title: "Next Smaller Element",
        topic: "Stack",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/immediate-smaller-element1142/1",
        problem: `Given an array arr[], find the Next Smaller Element for every element.
The Next Smaller Element of arr[i] is the first element to its right that is strictly smaller than arr[i].
If no such element exists, return -1 for that position.`,
        intuition: `Real-life analogy:
Look to your right in a queue for the first person shorter than you before anyone taller blocks the view.

How it works (simple steps):
1. Scan from right to left because the answer is on the right side.
2. Keep an increasing stack of values that could be the next smaller element.
3. Pop everything greater than or equal to the current value. Those values cannot be "strictly smaller" for the current value or any later value to the left that is at most as small.
4. The stack top is the answer, or -1 if the stack is empty.

Why this works:
Each value is pushed once and popped at most once, so the scan is linear.`,
        examples: [
          {
            input: `arr = [4, 8, 5, 2, 25]`,
            output: `[2, 5, 2, -1, -1]`,
            explanation: `For 8, the first smaller value on its right is 5. For 25, there is no smaller value on its right.`
          },
          {
            input: `arr = [13, 7, 6, 12]`,
            output: `[7, 6, -1, -1]`,
            explanation: `13 sees 7, 7 sees 6, and the last two have no smaller element to their right.`
          }
        ],
        solution: `class Solution {
    static ArrayList<Integer> nextSmallerEle(int[] arr) {
        int n = arr.length;
        int[] res = new int[n];
        Stack<Integer> stack = new Stack<>(); // Increasing stack of right-side candidates.

        // Traverse from right to left: the answer is on the right.
        for (int i = n - 1; i >= 0; i--) {
            // Remove values that are not strictly smaller than arr[i].
            while (!stack.isEmpty() && stack.peek() >= arr[i]) {
                stack.pop();
            }

            res[i] = stack.isEmpty() ? -1 : stack.peek();
            stack.push(arr[i]); // Current value is a candidate for elements on the left.
        }

        ArrayList<Integer> ans = new ArrayList<>();
        for (int val : res) {
            ans.add(val);
        }
        return ans;
    }
}

/*
Example walkthrough:
Input: arr = [4,8,5,2,25]

i=4, x=25: stack empty  -> -1, push 25 => [25]
i=3, x=2:  pop 25       -> -1, push 2  => [2]
i=2, x=5:  top 2 < 5    -> 2,  push 5  => [2,5]
i=1, x=8:  top 5 < 8    -> 5,  push 8  => [2,5,8]
i=0, x=4:  pop 8, pop 5, top 2 < 4 -> 2, push 4 => [2,4]

Output: [2,5,2,-1,-1]
*/`,
        notes: `Time: O(n), Space: O(n). Monotonic increasing stack scanned right to left; pop while top >= current.`,
        animation: {
          description: `Right-to-left scan: pop larger/equal values, then the stack top is the next smaller element.`,
          rows: [
            { label: `arr`, values: [4, 8, 5, 2, 25] },
            { label: `res`, values: [2, 5, 2, -1, -1] }
          ],
          steps: [
            {
              text: `i=4, x=25: stack is empty, so answer is -1. Push 25.`,
              highlights: { arr: { current: [4] }, res: { leader: [4] } },
              vars: { i: 4, stack: `[25]`, answer: -1 }
            },
            {
              text: `i=3, x=2: pop 25 because 25 >= 2. Stack empty, answer -1. Push 2.`,
              highlights: { arr: { current: [3] }, res: { leader: [3] } },
              vars: { i: 3, popped: `25`, stack: `[2]`, answer: -1 }
            },
            {
              text: `i=2, x=5: top 2 < 5, so answer is 2. Push 5.`,
              highlights: { arr: { current: [2] }, res: { leader: [2] } },
              vars: { i: 2, stack: `[2,5]`, answer: 2 }
            },
            {
              text: `i=1, x=8: top 5 < 8, so answer is 5. Push 8.`,
              highlights: { arr: { current: [1] }, res: { leader: [1] } },
              vars: { i: 1, stack: `[2,5,8]`, answer: 5 }
            },
            {
              text: `i=0, x=4: pop 8 and 5, then top 2 < 4. Answer is 2.`,
              highlights: { arr: { current: [0] }, res: { leader: [0,1,2,3,4] } },
              vars: { i: 0, popped: `8,5`, stack: `[2,4]`, result: `[2,5,2,-1,-1]` }
            }
          ]
        }
      },
      {
        id: "previous-smaller-element",
        title: "Previous Smaller Element",
        topic: "Stack",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/previous-smaller-element/1",
        problem: `Given an array arr[], find the Previous Smaller Element for every element.
The Previous Smaller Element of arr[i] is the first element to its left that is strictly smaller than arr[i].
If no such element exists, return -1 for that position.`,
        intuition: `Real-life analogy:
Look to your left in a queue for the first person shorter than you before anyone taller blocks the view.

How it works (simple steps):
1. Scan from left to right.
2. Keep an increasing stack of values that could still be the previous smaller element.
3. Before answering the current value, pop everything greater than or equal to it. Those values cannot be "strictly smaller" for the current value or any later value at least as small.
4. The stack top is the answer, or -1 if the stack is empty.

Why this works:
The increasing stack exposes the nearest smaller candidate immediately at the top.`,
        examples: [
          {
            input: `arr = [1, 6, 2]`,
            output: `[-1, 1, 1]`,
            explanation: `For 6 the previous smaller value is 1, and for 2 it is also 1.`
          },
          {
            input: `arr = [1, 5, 0, 3, 4, 5]`,
            output: `[-1, 1, -1, 0, 3, 4]`,
            explanation: `For 0 there is no smaller value on its left, so the answer is -1.`
          }
        ],
        solution: `class Solution {
    public static ArrayList<Integer> prevSmaller(int[] arr) {
        Stack<Integer> stack = new Stack<>(); // Increasing stack of useful candidates.
        ArrayList<Integer> ans = new ArrayList<>();

        for (int x : arr) {
            // Remove values that are not strictly smaller than x.
            while (!stack.isEmpty() && stack.peek() >= x) {
                stack.pop();
            }

            ans.add(stack.isEmpty() ? -1 : stack.peek());
            stack.push(x); // Current value is a candidate for elements on the right.
        }

        return ans;
    }
}

/*
Example walkthrough:
Input: arr = [1,5,0,3,4,5]

x=1: stack empty -> -1, push 1 => [1]
x=5: top 1 < 5  -> 1,  push 5 => [1,5]
x=0: pop 5, pop 1, stack empty -> -1, push 0 => [0]
x=3: top 0 < 3  -> 0,  push 3 => [0,3]
x=4: top 3 < 4  -> 3,  push 4 => [0,3,4]
x=5: top 4 < 5  -> 4,  push 5 => [0,3,4,5]

Output: [-1,1,-1,0,3,4]
*/`,
        notes: `Time: O(n), Space: O(n). Monotonic increasing stack scanned left to right; pop while top >= current.`,
        animation: {
          description: `Left-to-right scan: pop larger/equal values, then the stack top is the previous smaller element.`,
          rows: [
            { label: `arr`, values: [1, 5, 0, 3, 4, 5] },
            { label: `res`, values: [-1, 1, -1, 0, 3, 4] }
          ],
          steps: [
            {
              text: `x=1: stack is empty, so answer is -1. Push 1.`,
              highlights: { arr: { current: [0] }, res: { leader: [0] } },
              vars: { current: 1, stack: `[1]`, answer: -1 }
            },
            {
              text: `x=5: top 1 < 5, so answer is 1. Push 5.`,
              highlights: { arr: { current: [1] }, res: { leader: [1] } },
              vars: { current: 5, stack: `[1,5]`, answer: 1 }
            },
            {
              text: `x=0: pop 5 and 1. Stack is empty, so answer is -1. Push 0.`,
              highlights: { arr: { current: [2] }, res: { leader: [2] } },
              vars: { current: 0, popped: `5,1`, stack: `[0]`, answer: -1 }
            },
            {
              text: `x=3: top 0 < 3, so answer is 0. Push 3.`,
              highlights: { arr: { current: [3] }, res: { leader: [3] } },
              vars: { current: 3, stack: `[0,3]`, answer: 0 }
            },
            {
              text: `x=4 gets 3 and x=5 gets 4. Final answer is [-1,1,-1,0,3,4].`,
              highlights: { arr: { current: [4,5] }, res: { leader: [0,1,2,3,4,5] } },
              vars: { stack: `[0,3,4,5]`, result: `[-1,1,-1,0,3,4]` }
            }
          ]
        }
      }
    ]
  }
;
