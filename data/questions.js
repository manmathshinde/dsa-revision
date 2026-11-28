import { systemDesignJavaClass } from "./system-design-java.js";

export const course = [
  {
    id: "arrays",
    title: "Class 1 - Arrays",
    questions: [
      {
        id: "leaders-in-an-array",
        title: "Leaders in an Array",
        topic: "Arrays",
        difficulty: "Easy",
        source: "https://www.geeksforgeeks.org/problems/leaders-in-an-array-1587115620/1",
        problem: `Given an array arr[], find all the leaders in the array.
An element is a leader if it is greater than or equal to all elements to its right.
The rightmost element is always a leader.`,
        examples: [
          {
            input: `arr = [16, 17, 4, 3, 5, 2]`,
            output: `[17, 5, 2]`,
            explanation: `17 is greater than all elements to its right, 5 is greater than 2, and 2 is the rightmost element.`
          },
          {
            input: `arr = [1, 2, 3, 4, 0]`,
            output: `[4, 0]`
          }
        ],
        solution: `class Solution {
    static ArrayList<Integer> leaders(int[] arr) {
        ArrayList<Integer> result = new ArrayList<>();
        int n = arr.length;

        // Suffix max idea: track maximum element seen from the right side.
        int maxFromRight = arr[n - 1];

        // Rightmost element is always a leader.
        result.add(arr[n - 1]);

        // Traverse from right to left.
        for (int i = n - 2; i >= 0; i--) {
            // If current element is >= max on its right, it is a leader.
            if (arr[i] >= maxFromRight) {
                result.add(arr[i]);
                maxFromRight = arr[i]; // Update suffix maximum.
            }
        }

        // Leaders were collected from right to left, reverse to restore original order.
        Collections.reverse(result);
        return result;
    }
}

/*
Example walkthrough:
Input: arr = [16, 17, 4, 3, 5, 2]

Initial:
  maxFromRight = 2
  result = [2]

i=4, arr[4]=5:  5 >= 2  -> leader, result=[2,5], maxFromRight=5
i=3, arr[3]=3:  3 >= 5  -> no
i=2, arr[2]=4:  4 >= 5  -> no
i=1, arr[1]=17: 17 >= 5 -> leader, result=[2,5,17], maxFromRight=17
i=0, arr[0]=16: 16 >= 17 -> no

Reverse result: [17, 5, 2]
Output: [17, 5, 2]
*/`,
        notes: `Time: O(n), Space: O(n) for answer. Uses suffix maximum concept by scanning from right to left.`,
        animation: {
          description: "Suffix-max scan from right to left to find leaders.",
          rows: [
            { label: "arr", values: [16, 17, 4, 3, 5, 2] }
          ],
          steps: [
            {
              text: "Start from rightmost element. It is always a leader. maxFromRight = 2.",
              highlights: { arr: { current: [5], leader: [5] } },
              vars: { i: 5, "arr[i]": 2, maxFromRight: 2, leaders: "[2]" }
            },
            {
              text: "i=4, arr[4]=5 >= maxFromRight(2), so 5 is a leader. Update maxFromRight.",
              highlights: { arr: { current: [4], leader: [4, 5] } },
              vars: { i: 4, "arr[i]": 5, maxFromRight: 5, leaders: "[2, 5]" }
            },
            {
              text: "i=3, arr[3]=3 < maxFromRight(5), so 3 is not a leader.",
              highlights: { arr: { current: [3], leader: [4, 5] } },
              vars: { i: 3, "arr[i]": 3, maxFromRight: 5, leaders: "[2, 5]" }
            },
            {
              text: "i=2, arr[2]=4 < maxFromRight(5), so 4 is not a leader.",
              highlights: { arr: { current: [2], leader: [4, 5] } },
              vars: { i: 2, "arr[i]": 4, maxFromRight: 5, leaders: "[2, 5]" }
            },
            {
              text: "i=1, arr[1]=17 >= maxFromRight(5), so 17 is a leader. Update maxFromRight.",
              highlights: { arr: { current: [1], leader: [1, 4, 5] } },
              vars: { i: 1, "arr[i]": 17, maxFromRight: 17, leaders: "[2, 5, 17]" }
            },
            {
              text: "i=0, arr[0]=16 < maxFromRight(17), so 16 is not a leader.",
              highlights: { arr: { current: [0], leader: [1, 4, 5] } },
              vars: { i: 0, "arr[i]": 16, maxFromRight: 17, leaders: "[2, 5, 17]" }
            },
            {
              text: "Scan complete. Reverse collected leaders to get original order.",
              highlights: { arr: { leader: [1, 4, 5] } },
              vars: { result: "[17, 5, 2]" }
            }
          ]
        }
      },
      {
        id: "equilibrium-point",
        title: "Equilibrium Point",
        topic: "Arrays",
        difficulty: "Easy",
        source: "https://www.geeksforgeeks.org/problems/equilibrium-point-1587115620/1",
        problem: `Given an array arr[], find the first equilibrium point.
An equilibrium point is an index such that the sum of elements before it is equal to the sum of elements after it.
Return -1 if no equilibrium point exists.
(Note: GFG commonly uses 1-based indexing in this problem; adjust if needed.)`,
        examples: [
          {
            input: `arr = [1, 3, 5, 2, 2]`,
            output: `3`,
            explanation: `Elements before index 3: 1+3=4. Elements after index 3: 2+2=4.`
          },
          {
            input: `arr = [1, 2, 3]`,
            output: `-1`
          }
        ],
        solution: `class Solution {
    public static int findEquilibrium(int[] arr) {
        int n = arr.length;

        // ps[i] stores prefix sum from index 0 to i.
        int[] ps = new int[n];
        // ss[i] stores suffix sum from index i to n-1.
        int[] ss = new int[n];

        // Build prefix sum array.
        ps[0] = arr[0];
        for (int i = 1; i < n; i++) {
            ps[i] = ps[i - 1] + arr[i];
        }

        // Build suffix sum array.
        ss[n - 1] = arr[n - 1];
        for (int i = n - 2; i >= 0; i--) {
            ss[i] = ss[i + 1] + arr[i];
        }

        // Check each index for equilibrium.
        for (int i = 0; i < n; i++) {
            int ls = 0; // Sum of elements on left side.
            int rs = 0; // Sum of elements on right side.

            if (i > 0) {
                ls = ps[i - 1];
            } else {
                ls = 0;
            }

            if (i < n - 1) {
                rs = ss[i + 1];
            } else {
                rs = 0;
            }

            // Equilibrium point: left sum == right sum.
            if (ls == rs) {
                return i + 1; // 1-based index as per GFG/example. Use 'return i;' for 0-based.
            }
        }

        return -1; // No equilibrium point found.
    }
}

/*
Example walkthrough:
Input: arr = [1, 3, 5, 2, 2], n = 5

Build prefix sum array ps (left-to-right):
  ps[0] = 1
  ps[1] = 1 + 3 = 4
  ps[2] = 4 + 5 = 9
  ps[3] = 9 + 2 = 11
  ps[4] = 11 + 2 = 13
  ps = [1, 4, 9, 11, 13]

Build suffix sum array ss (right-to-left):
  ss[4] = 2
  ss[3] = 2 + 2 = 4
  ss[2] = 5 + 4 = 9
  ss[1] = 3 + 9 = 12
  ss[0] = 1 + 12 = 13
  ss = [13, 12, 9, 4, 2]

Check each index i:
  i=0: ls=0,      rs=ss[1]=12 -> not equal
  i=1: ls=ps[0]=1, rs=ss[2]=9  -> not equal
  i=2: ls=ps[1]=4, rs=ss[3]=4  -> equal => return i+1 = 3

Output: 3
*/`,
        notes: `Time: O(n), Space: O(n). Uses prefix sum and suffix sum arrays, matching the requested approach.`,
        animation: {
          description: "Build prefix/suffix sums, then compare ls and rs at each index.",
          rows: [
            { label: "arr", values: [1, 3, 5, 2, 2] },
            { label: "ps", values: [1, 4, 9, 11, 13] },
            { label: "ss", values: [13, 12, 9, 4, 2] }
          ],
          steps: [
            {
              text: "Prefix sums ps: ps[0]=1, then ps[i]=ps[i-1]+arr[i].",
              highlights: { arr: { leader: [0, 1, 2, 3, 4] }, ps: { leader: [0, 1, 2, 3, 4] } },
              vars: { ps: "[1, 4, 9, 11, 13]" }
            },
            {
              text: "Suffix sums ss: ss[n-1]=2, then ss[i]=ss[i+1]+arr[i] moving left.",
              highlights: { arr: { leader: [0, 1, 2, 3, 4] }, ss: { leader: [0, 1, 2, 3, 4] } },
              vars: { ss: "[13, 12, 9, 4, 2]" }
            },
            {
              text: "i=0: ls=0 (no left side), rs=ss[1]=12. ls != rs.",
              highlights: { arr: { current: [0] }, ss: { compare: [1] } },
              vars: { i: 0, ls: 0, rs: 12, "ls == rs": "false" }
            },
            {
              text: "i=1: ls=ps[0]=1, rs=ss[2]=9. ls != rs.",
              highlights: { arr: { current: [1] }, ps: { compare: [0] }, ss: { compare: [2] } },
              vars: { i: 1, ls: 1, rs: 9, "ls == rs": "false" }
            },
            {
              text: "i=2: ls=ps[1]=4, rs=ss[3]=4. ls == rs, equilibrium found.",
              highlights: { arr: { current: [2], leader: [2] }, ps: { compare: [1] }, ss: { compare: [3] } },
              vars: { i: 2, ls: 4, rs: 4, "ls == rs": "true", result: "3 (1-based)" }
            }
          ]
        }
      },
      {
        id: "sum-of-queries",
        title: "Sum of Queries",
        topic: "Arrays",
        difficulty: "Easy",
        source: "https://www.geeksforgeeks.org/problems/sum-of-query-ii5310/1",
        problem: `Given an array arr[] and a list of queries, where each query is [l, r], find the sum of elements in the range l to r for each query.
(Return answers for all queries.)`,
        examples: [
          {
            input: `arr = [1, 2, 3, 4, 5], queries = [[0,2], [1,3], [2,4]]`,
            output: `[6, 9, 12]`,
            explanation: `[0,2]=1+2+3=6, [1,3]=2+3+4=9, [2,4]=3+4+5=12.`
          }
        ],
        solution: `class Solution {
    List<Integer> querySum(int n, int[] arr, int q, int[][] queries) {
        // Build prefix sum array where pref[i] = sum of arr[0...i-1].
        long[] pref = new long[n + 1];
        for (int i = 0; i < n; i++) {
            pref[i + 1] = pref[i] + arr[i]; // Prefix sum accumulation.
        }

        List<Integer> ans = new ArrayList<>();

        // Answer each query in O(1) using prefix sums.
        for (int i = 0; i < q; i++) {
            int l = queries[i][0];
            int r = queries[i][1];

            // Sum(l, r) = pref[r + 1] - pref[l].
            long sum = pref[r + 1] - pref[l];
            ans.add((int) sum);
        }

        return ans;
    }
}

/*
Example walkthrough:
Input: arr = [1,2,3,4,5], queries = [[0,2],[1,3],[2,4]]

Prefix sum array:
  pref[0]=0
  pref[1]=1
  pref[2]=3
  pref[3]=6
  pref[4]=10
  pref[5]=15

Query [0,2]: pref[3]-pref[0] = 6-0 = 6
Query [1,3]: pref[4]-pref[1] = 10-1 = 9
Query [2,4]: pref[5]-pref[2] = 15-3 = 12

Output: [6, 9, 12]
*/`,
        notes: `Time: O(n+q), Space: O(n). Prefix sum gives O(1) range sum per query.`,
        animation: {
          description: `Build prefix sum array, then answer each query as pref[r+1] - pref[l].`,
          rows: [
            {
              label: `arr`,
              values: [1, 2, 3, 4, 5]
            },
            {
              label: `pref`,
              values: [0, 1, 3, 6, 10, 15]
            }
          ],
          steps: [
            {
              text: `Build prefix sum: pref[0]=0, pref[i+1]=pref[i]+arr[i].`,
              highlights: {
                arr: {
                  leader: [0, 1, 2, 3, 4]
                },
                pref: {
                  leader: [0, 1, 2, 3, 4, 5]
                }
              },
              vars: {
                pref: `[0,1,3,6,10,15]`
              }
            },
            {
              text: `Query [0,2]: sum = pref[3] - pref[0] = 6 - 0 = 6.`,
              highlights: {
                arr: {
                  compare: [0, 1, 2]
                },
                pref: {
                  current: [3],
                  compare: [0]
                }
              },
              vars: {
                query: `[0,2]`,
                sum: `6-0=6`
              }
            },
            {
              text: `Query [1,3]: sum = pref[4] - pref[1] = 10 - 1 = 9.`,
              highlights: {
                arr: {
                  compare: [1, 2, 3]
                },
                pref: {
                  current: [4],
                  compare: [1]
                }
              },
              vars: {
                query: `[1,3]`,
                sum: `10-1=9`
              }
            },
            {
              text: `Query [2,4]: sum = pref[5] - pref[2] = 15 - 3 = 12.`,
              highlights: {
                arr: {
                  compare: [2, 3, 4]
                },
                pref: {
                  current: [5],
                  compare: [2]
                }
              },
              vars: {
                query: `[2,4]`,
                sum: `15-3=12`
              }
            },
            {
              text: `All queries answered using prefix sums.`,
              highlights: {
                pref: {
                  leader: [0, 1, 2, 3, 4, 5]
                }
              },
              vars: {
                result: `[6, 9, 12]`
              }
            }
          ]
        }
      },
      {
        id: "max-subarray-sum-of-size-k",
        title: "Max Subarray Sum of Size K",
        topic: "Arrays",
        difficulty: "Easy",
        source: "https://www.geeksforgeeks.org/problems/max-sum-subarray-of-size-k5313/1",
        problem: `Given an array arr[] of integers and an integer k, find the maximum sum of a subarray of size k.`,
        examples: [
          {
            input: `arr = [100, 200, 300, 400], k = 2`,
            output: `700`,
            explanation: `Subarray [300, 400] has maximum sum 700.`
          },
          {
            input: `arr = [1, 4, 2, 10, 23, 3, 1, 0, 20], k = 4`,
            output: `39`,
            explanation: `Subarray [4, 2, 10, 23] has maximum sum 39.`
          }
        ],
        solution: `class Solution {
    public int maximumSumSubarray(int[] arr, int k) {
        int n = arr.length;
        int windowSum = 0;

        // Build sum of first window of size k.
        for (int i = 0; i < k; i++) {
            windowSum += arr[i];
        }

        int maxSum = windowSum;

        // Slide window: add incoming element, remove outgoing element.
        for (int i = k; i < n; i++) {
            windowSum += arr[i];     // Include new element entering window.
            windowSum -= arr[i - k]; // Remove element leaving window.

            if (windowSum > maxSum) {
                maxSum = windowSum; // Update maximum window sum.
            }
        }

        return maxSum;
    }
}

/*
Example walkthrough:
Input: arr = [100, 200, 300, 400], k = 2

First window [100,200]: windowSum = 300, maxSum = 300

i=2: windowSum = 300 + 300 - 100 = 500, maxSum = 500  (window [200,300])
i=3: windowSum = 500 + 400 - 200 = 700, maxSum = 700  (window [300,400])

Output: 700

Prefix sum note:
A fixed window sum can also be computed as pref[j+1] - pref[i].
Sliding window avoids extra prefix array and is O(1) space.
*/`,
        notes: `Time: O(n), Space: O(1). Sliding window; can also be understood via prefix sums.`,
        animation: {
          description: `Sliding window of fixed size k: add incoming, remove outgoing.`,
          rows: [
            {
              label: `arr`,
              values: [100, 200, 300, 400]
            }
          ],
          steps: [
            {
              text: `Build first window of size k=2: [100,200]. windowSum=300.`,
              highlights: {
                arr: {
                  current: [0, 1]
                }
              },
              vars: {
                k: 2,
                windowSum: 300,
                maxSum: 300
              }
            },
            {
              text: `Slide right: add arr[2]=300, remove arr[0]=100. window [200,300].`,
              highlights: {
                arr: {
                  current: [1, 2]
                }
              },
              vars: {
                windowSum: `300+300-100=500`,
                maxSum: 500
              }
            },
            {
              text: `Slide right: add arr[3]=400, remove arr[1]=200. window [300,400].`,
              highlights: {
                arr: {
                  current: [2, 3]
                }
              },
              vars: {
                windowSum: `500+400-200=700`,
                maxSum: 700
              }
            },
            {
              text: `End of array. Maximum window sum is 700.`,
              highlights: {
                arr: {
                  leader: [2, 3]
                }
              },
              vars: {
                result: 700
              }
            }
          ]
        }
      },
      {
        id: "two-sum-problem",
        title: "2 Sum Problem",
        topic: "Arrays",
        difficulty: "Easy",
        source: "https://www.geeksforgeeks.org/problems/key-pair5616/1",
        problem: `Given an array arr[] and a target value, determine whether there exists a pair of elements whose sum is equal to the target.
Return true if such a pair exists, otherwise false.`,
        examples: [
          {
            input: `arr = [1, 4, 45, 6, 10, 8], target = 16`,
            output: `true`,
            explanation: `6 + 10 = 16.`
          },
          {
            input: `arr = [1, 2, 4, 3, 6], target = 10`,
            output: `false`
          }
        ],
        solution: `class Solution {
    boolean twoSum(int[] arr, int target) {
        // HashSet stores numbers seen so far.
        HashSet<Integer> seen = new HashSet<>();

        for (int num : arr) {
            int complement = target - num; // Value needed to form target.

            // If complement already seen, we found a valid pair.
            if (seen.contains(complement)) {
                return true;
            }

            // Store current number for future elements.
            seen.add(num);
        }

        return false; // No pair found.
    }
}

/*
Example walkthrough:
Input: arr = [1, 4, 45, 6, 10, 8], target = 16

num=1:  complement=15, not in seen, seen={1}
num=4:  complement=12, not in seen, seen={1,4}
num=45: complement=-29,not in seen, seen={1,4,45}
num=6:  complement=10, not in seen, seen={1,4,45,6}
num=10: complement=6,  found in seen -> return true

Output: true
*/`,
        notes: `Time: O(n), Space: O(n). Hashing approach; useful when array is unsorted.`,
        animation: {
          description: `Check each number's complement in a hash set; add current number to set.`,
          rows: [
            {
              label: `arr`,
              values: [1, 4, 45, 6, 10, 8]
            }
          ],
          steps: [
            {
              text: `num=1, complement=15. Not in seen. Add 1.`,
              highlights: {
                arr: {
                  current: [0]
                }
              },
              vars: {
                target: 16,
                complement: 15,
                seen: `{1}`,
                found: `false`
              }
            },
            {
              text: `num=4, complement=12. Not in seen. Add 4.`,
              highlights: {
                arr: {
                  current: [1]
                }
              },
              vars: {
                target: 16,
                complement: 12,
                seen: `{1,4}`,
                found: `false`
              }
            },
            {
              text: `num=45, complement=-29. Not in seen. Add 45.`,
              highlights: {
                arr: {
                  current: [2]
                }
              },
              vars: {
                target: 16,
                complement: -29,
                seen: `{1,4,45}`,
                found: `false`
              }
            },
            {
              text: `num=6, complement=10. Not in seen. Add 6.`,
              highlights: {
                arr: {
                  current: [3]
                }
              },
              vars: {
                target: 16,
                complement: 10,
                seen: `{1,4,45,6}`,
                found: `false`
              }
            },
            {
              text: `num=10, complement=6. Found in seen! Pair is (6,10).`,
              highlights: {
                arr: {
                  current: [4],
                  leader: [3, 4]
                }
              },
              vars: {
                target: 16,
                complement: 6,
                seen: `{1,4,45,6}`,
                found: `true`
              }
            }
          ]
        }
      },
      {
        id: "trapping-rain-water",
        title: "Trapping Rain Water",
        topic: "Arrays",
        difficulty: "Hard",
        source: "https://www.geeksforgeeks.org/problems/trapping-rain-water-1587115621/1",
        problem: `Given an array arr[] representing heights of blocks, compute how much water can be trapped between the blocks after raining.`,
        examples: [
          {
            input: `arr = [3, 0, 2, 0, 4]`,
            output: `7`,
            explanation: `Water trapped = 3 + 1 + 3 = 7.`
          },
          {
            input: `arr = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]`,
            output: `6`
          }
        ],
        solution: `class Solution {
    public int maxWater(int[] arr) {
        int n = arr.length;
        if (n == 0) return 0;

        int[] leftMax = new int[n];  // Prefix max: max height from left up to i.
        int[] rightMax = new int[n]; // Suffix max: max height from right up to i.

        leftMax[0] = arr[0];
        for (int i = 1; i < n; i++) {
            // Prefix maximum at i.
            leftMax[i] = Math.max(leftMax[i - 1], arr[i]);
        }

        rightMax[n - 1] = arr[n - 1];
        for (int i = n - 2; i >= 0; i--) {
            // Suffix maximum at i.
            rightMax[i] = Math.max(rightMax[i + 1], arr[i]);
        }

        int water = 0;
        for (int i = 0; i < n; i++) {
            // Water at i depends on shorter boundary minus current height.
            water += Math.min(leftMax[i], rightMax[i]) - arr[i];
        }

        return water;
    }
}

/*
Example walkthrough:
Input: arr = [3, 0, 2, 0, 4]

Index:      0  1  2  3  4
arr:        3  0  2  0  4
leftMax:    3  3  3  3  4   (prefix max)
rightMax:   4  4  4  4  4   (suffix max)
min(L,R):   3  3  3  3  4
water:      0  3  1  3  0   -> min(L,R)-arr[i]

Total water = 0+3+1+3+0 = 7
Output: 7
*/`,
        notes: `Time: O(n), Space: O(n). Uses prefix max and suffix max arrays.`,
        animation: {
          description: `Water at i = min(leftMax[i], rightMax[i]) - arr[i].`,
          rows: [
            {
              label: `arr`,
              values: [3, 0, 2, 0, 4]
            },
            {
              label: `leftMax`,
              values: [3, 3, 3, 3, 4]
            },
            {
              label: `rightMax`,
              values: [4, 4, 4, 4, 4]
            }
          ],
          steps: [
            {
              text: `Build leftMax (prefix max) from left to right.`,
              highlights: {
                leftMax: {
                  leader: [0, 1, 2, 3, 4]
                },
                arr: {
                  compare: [0, 1, 2, 3, 4]
                }
              },
              vars: {
                leftMax: `[3,3,3,3,4]`
              }
            },
            {
              text: `Build rightMax (suffix max) from right to left.`,
              highlights: {
                rightMax: {
                  leader: [0, 1, 2, 3, 4]
                },
                arr: {
                  compare: [0, 1, 2, 3, 4]
                }
              },
              vars: {
                rightMax: `[4,4,4,4,4]`
              }
            },
            {
              text: `i=1: min(3,4)-0 = 3 units of water.`,
              highlights: {
                arr: {
                  current: [1]
                },
                leftMax: {
                  compare: [1]
                },
                rightMax: {
                  compare: [1]
                }
              },
              vars: {
                i: 1,
                waterAtI: 3,
                total: 3
              }
            },
            {
              text: `i=2: min(3,4)-2 = 1 unit of water.`,
              highlights: {
                arr: {
                  current: [2]
                },
                leftMax: {
                  compare: [2]
                },
                rightMax: {
                  compare: [2]
                }
              },
              vars: {
                i: 2,
                waterAtI: 1,
                total: 4
              }
            },
            {
              text: `i=3: min(3,4)-0 = 3 units of water.`,
              highlights: {
                arr: {
                  current: [3]
                },
                leftMax: {
                  compare: [3]
                },
                rightMax: {
                  compare: [3]
                }
              },
              vars: {
                i: 3,
                waterAtI: 3,
                total: 7
              }
            },
            {
              text: `i=0,4 have water 0. Total trapped water = 7.`,
              highlights: {
                arr: {
                  leader: [1, 2, 3]
                }
              },
              vars: {
                result: 7
              }
            }
          ]
        }
      },
      {
        id: "kadanes-algorithm",
        title: "Kadane's Algorithm",
        topic: "Arrays",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/kadanes-algorithm-1587115620/1",
        problem: `Given an integer array arr[], find the maximum sum of a contiguous subarray.`,
        examples: [
          {
            input: `arr = [2, 3, -8, 7, -1, 2, 3]`,
            output: `11`,
            explanation: `Subarray [7, -1, 2, 3] has maximum sum 11.`
          },
          {
            input: `arr = [-2, -4]`,
            output: `-2`
          }
        ],
        solution: `class Solution {
    int maxSubarraySum(int[] arr) {
        // maxEnding: maximum subarray sum ending at current index.
        int maxEnding = arr[0];
        int maxSoFar = arr[0];

        for (int i = 1; i < arr.length; i++) {
            // Either extend previous subarray, or start fresh at arr[i].
            maxEnding = Math.max(arr[i], maxEnding + arr[i]);

            // Update global maximum.
            maxSoFar = Math.max(maxSoFar, maxEnding);
        }

        return maxSoFar;
    }
}

/*
Example walkthrough:
Input: arr = [2, 3, -8, 7, -1, 2, 3]

i=0: maxEnding=2,   maxSoFar=2
i=1: maxEnding=max(3, 2+3)=5,      maxSoFar=5
i=2: maxEnding=max(-8, 5-8)=-3,    maxSoFar=5
i=3: maxEnding=max(7, -3+7)=7,     maxSoFar=7
i=4: maxEnding=max(-1, 7-1)=6,     maxSoFar=7
i=5: maxEnding=max(2, 6+2)=8,      maxSoFar=8
i=6: maxEnding=max(3, 8+3)=11,     maxSoFar=11

Output: 11

Prefix-sum intuition:
subarray sum(i,j) = pref[j] - pref[i-1], and Kadane efficiently tracks
the best running subarray ending at each index.
*/`,
        notes: `Time: O(n), Space: O(1). Kadane's algorithm; related to prefix-sum difference intuition.`,
        animation: {
          description: `Track maxEnding at current index and maxSoFar globally.`,
          rows: [
            {
              label: `arr`,
              values: [2, 3, -8, 7, -1, 2, 3]
            }
          ],
          steps: [
            {
              text: `i=0: initialize maxEnding=2, maxSoFar=2.`,
              highlights: {
                arr: {
                  current: [0]
                }
              },
              vars: {
                i: 0,
                "arr[i]": 2,
                maxEnding: 2,
                maxSoFar: 2
              }
            },
            {
              text: `i=1: maxEnding=max(3,2+3)=5, maxSoFar=5.`,
              highlights: {
                arr: {
                  current: [1],
                  leader: [0, 1]
                }
              },
              vars: {
                i: 1,
                "arr[i]": 3,
                maxEnding: 5,
                maxSoFar: 5
              }
            },
            {
              text: `i=2: maxEnding=max(-8,5-8)=-3, maxSoFar stays 5.`,
              highlights: {
                arr: {
                  current: [2]
                }
              },
              vars: {
                i: 2,
                "arr[i]": -8,
                maxEnding: -3,
                maxSoFar: 5
              }
            },
            {
              text: `i=3: maxEnding=max(7,-3+7)=7. Start fresh at 7. maxSoFar=7.`,
              highlights: {
                arr: {
                  current: [3],
                  leader: [3]
                }
              },
              vars: {
                i: 3,
                "arr[i]": 7,
                maxEnding: 7,
                maxSoFar: 7
              }
            },
            {
              text: `i=4: maxEnding=max(-1,7-1)=6, maxSoFar=7.`,
              highlights: {
                arr: {
                  current: [4],
                  leader: [3, 4]
                }
              },
              vars: {
                i: 4,
                "arr[i]": -1,
                maxEnding: 6,
                maxSoFar: 7
              }
            },
            {
              text: `i=5: maxEnding=max(2,6+2)=8, maxSoFar=8.`,
              highlights: {
                arr: {
                  current: [5],
                  leader: [3, 4, 5]
                }
              },
              vars: {
                i: 5,
                "arr[i]": 2,
                maxEnding: 8,
                maxSoFar: 8
              }
            },
            {
              text: `i=6: maxEnding=max(3,8+3)=11, maxSoFar=11. Best subarray found.`,
              highlights: {
                arr: {
                  current: [6],
                  leader: [3, 4, 5, 6]
                }
              },
              vars: {
                i: 6,
                "arr[i]": 3,
                maxEnding: 11,
                maxSoFar: 11
              }
            }
          ]
        }
      },
      {
        id: "indexes-of-subarray-sum",
        title: "Indexes of Subarray Sum",
        topic: "Arrays",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/subarray-with-given-sum-1587115621/1",
        problem: `Given a non-negative integer array arr[] and a target sum, find the first continuous subarray whose sum equals target.
Return 1-based start and end indexes. If not found, return [-1].
(For GFG's non-negative variant, sliding window is efficient.)`,
        examples: [
          {
            input: `arr = [1, 2, 3, 7, 5], target = 12`,
            output: `[2, 4]`,
            explanation: `2 + 3 + 7 = 12.`
          },
          {
            input: `arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], target = 15`,
            output: `[1, 5]`
          }
        ],
        solution: `class Solution {
    static ArrayList<Integer> subarraySum(int[] arr, int target) {
        ArrayList<Integer> ans = new ArrayList<>();
        int left = 0;
        int currentSum = 0;

        // Sliding window works well here because array elements are non-negative.
        for (int right = 0; right < arr.length; right++) {
            currentSum += arr[right]; // Expand window to the right.

            // Shrink window while sum is greater than target.
            while (currentSum > target && left <= right) {
                currentSum -= arr[left];
                left++;
            }

            // Check if current window sum matches target.
            if (currentSum == target) {
                ans.add(left + 1);  // 1-based index for GFG.
                ans.add(right + 1); // 1-based index for GFG.
                return ans;
            }
        }

        ans.add(-1);
        return ans;
    }
}

/*
Example walkthrough:
Input: arr = [1, 2, 3, 7, 5], target = 12

left=0, currentSum=0

right=0: currentSum=1
right=1: currentSum=3
right=2: currentSum=6
right=3: currentSum=13  (>12) -> shrink: currentSum=12, left=1
         currentSum==12 -> return [2,4] (1-based)

Output: [2, 4]

Prefix-sum relation:
Window sum(l,r) = pref[r+1] - pref[l].
With non-negative numbers, sliding window is an efficient way to find target.
*/`,
        notes: `Time: O(n), Space: O(1). Uses sliding window; for non-negative arrays it aligns with prefix-sum window behavior.`,
        animation: {
          description: `Sliding window (non-negative array): expand right, shrink left while sum > target.`,
          rows: [
            {
              label: `arr`,
              values: [1, 2, 3, 7, 5]
            }
          ],
          steps: [
            {
              text: `right=0: add arr[0]=1. currentSum=1.`,
              highlights: {
                arr: {
                  current: [0]
                }
              },
              vars: {
                left: 0,
                right: 0,
                currentSum: 1,
                target: 12
              }
            },
            {
              text: `right=1: add arr[1]=2. currentSum=3.`,
              highlights: {
                arr: {
                  current: [0, 1]
                }
              },
              vars: {
                left: 0,
                right: 1,
                currentSum: 3,
                target: 12
              }
            },
            {
              text: `right=2: add arr[2]=3. currentSum=6.`,
              highlights: {
                arr: {
                  current: [0, 1, 2]
                }
              },
              vars: {
                left: 0,
                right: 2,
                currentSum: 6,
                target: 12
              }
            },
            {
              text: `right=3: add arr[3]=7. currentSum=13 > 12, shrink from left.`,
              highlights: {
                arr: {
                  current: [0, 1, 2, 3],
                  compare: [0]
                }
              },
              vars: {
                left: 0,
                right: 3,
                currentSum: 13,
                target: 12
              }
            },
            {
              text: `Remove arr[0]=1: currentSum=12, left=1. Sum matches target.`,
              highlights: {
                arr: {
                  leader: [1, 2, 3]
                }
              },
              vars: {
                left: 1,
                right: 3,
                currentSum: 12,
                target: 12,
                result: `[2, 4] (1-based)`
              }
            }
          ]
        }
      }
    ],
    practiceQuestions: [
      {
        id: "maximum-index",
        title: "Maximum Index",
        topic: "Arrays",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/maximum-index3307/0",
        problem: `Given an array arr[], find the maximum value of j - i such that arr[i] <= arr[j] and i <= j.`,
        examples: [
          { input: `arr = [1, 10]`, output: `1` },
          { input: `arr = [34, 8, 10, 3, 2, 80, 30, 33, 1]`, output: `6`, explanation: `arr[1]=8 <= arr[7]=33, j-i = 6.` }
        ],
        solution: `class Solution {
    int maxIndexDiff(int[] arr) {
        int n = arr.length;
        int[] lMin = new int[n]; // prefix minimum
        int[] rMax = new int[n]; // suffix maximum

        lMin[0] = arr[0];
        for (int i = 1; i < n; i++) {
            lMin[i] = Math.min(arr[i], lMin[i - 1]); // smallest value from left up to i
        }

        rMax[n - 1] = arr[n - 1];
        for (int j = n - 2; j >= 0; j--) {
            rMax[j] = Math.max(arr[j], rMax[j + 1]); // largest value from right up to j
        }

        int i = 0, j = 0, ans = -1;
        // Two pointers over lMin and rMax.
        while (i < n && j < n) {
            if (lMin[i] <= rMax[j]) {
                ans = Math.max(ans, j - i); // valid pair, try bigger gap
                j++;
            } else {
                i++; // need smaller left min
            }
        }
        return ans;
    }
}

/*
Example walkthrough:
arr  = [34,8,10,3,2,80,30,33,1]
lMin = [34,8,8,3,2,2,2,2,1]
rMax = [80,80,80,80,80,80,33,33,1]

i=0,j=0: 34<=80 -> ans=0, j=1
...
i=1,j=7: 8<=33  -> ans=6, j=8
i=1,j=8: 8<=1   -> i=2 ... ends
Output: 6
*/`,
        notes: `Time: O(n), Space: O(n). Uses prefix min and suffix max arrays.`,
        animation: {
          description: "Prefix min + suffix max, then two pointers to maximize j-i.",
          rows: [{ label: "arr", values: [34, 8, 10, 3, 2, 80, 30, 33, 1] }, { label: "lMin", values: [34, 8, 8, 3, 2, 2, 2, 2, 1] }, { label: "rMax", values: [80, 80, 80, 80, 80, 80, 33, 33, 1] }],
          steps: [
            { text: "Build lMin prefix minimums and rMax suffix maximums.", highlights: { lMin: { leader: [0,1,2,3,4,5,6,7,8] }, rMax: { leader: [0,1,2,3,4,5,6,7,8] } }, vars: { lMin: "[34,8,8,3,2,2,2,2,1]", rMax: "[80,80,80,80,80,80,33,33,1]" } },
            { text: "i=0,j=0: lMin[0]<=rMax[0] (34<=80), ans=0, j++.", highlights: { lMin: { current: [0] }, rMax: { compare: [0] } }, vars: { i: 0, j: 1, ans: 0 } },
            { text: "i=1,j=7: lMin[1]<=rMax[7] (8<=33), ans=max(5,6)=6, j++.", highlights: { lMin: { current: [1] }, rMax: { compare: [7] } }, vars: { i: 1, j: 8, ans: 6 } },
            { text: "i=1,j=8: lMin[1]<=rMax[8] (8<=1) is false, i++.", highlights: { lMin: { current: [1] }, rMax: { compare: [8] } }, vars: { i: 2, j: 8, ans: 6 } },
            { text: "Pointers finish. Maximum index difference is 6.", highlights: { arr: { leader: [1, 7] } }, vars: { result: 6 } }
          ]
        }
      },
      {
        id: "move-all-zeroes-to-end",
        title: "Move All Zeroes to End",
        topic: "Arrays",
        difficulty: "Easy",
        source: "https://www.geeksforgeeks.org/problems/move-all-zeroes-to-end-of-array0751/1",
        problem: `Given an array arr[], push all zeros to the end while maintaining the order of non-zero elements. Do it in place.`,
        examples: [
          { input: `arr = [1, 2, 0, 4, 3, 0, 5, 0]`, output: `[1, 2, 4, 3, 5, 0, 0, 0]` },
          { input: `arr = [0, 0, 1, 2]`, output: `[1, 2, 0, 0]` }
        ],
        solution: `class Solution {
    void pushZerosToEnd(int[] arr) {
        int insertPos = 0; // position for next non-zero

        // Move all non-zero elements to front in order.
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] != 0) {
                arr[insertPos] = arr[i];
                insertPos++;
            }
        }

        // Fill remaining positions with zeros.
        while (insertPos < arr.length) {
            arr[insertPos] = 0;
            insertPos++;
        }
    }
}

/*
Example walkthrough:
arr = [1,2,0,4,3,0,5,0], insertPos=0

i=0,1!=0 -> arr[0]=1, insertPos=1
i=1,2!=0 -> arr[1]=2, insertPos=2
i=2,0    -> skip
i=3,4!=0 -> arr[2]=4, insertPos=3
i=4,3!=0 -> arr[3]=3, insertPos=4
i=5,0    -> skip
i=6,5!=0 -> arr[4]=5, insertPos=5
i=7,0    -> skip

Fill zeros: arr[5]=0,arr[6]=0,arr[7]=0
Output: [1,2,4,3,5,0,0,0]
*/`,
        notes: `Time: O(n), Space: O(1). Stable compaction of non-zero elements.`,
        animation: {
          description: "Copy non-zero elements forward, then fill remaining with zeros.",
          rows: [{ label: "arr", values: [1, 2, 0, 4, 3, 0, 5, 0] }],
          steps: [
            { text: "i=0: value 1 is non-zero, place at insertPos 0.", highlights: { arr: { current: [0], leader: [0] } }, vars: { insertPos: 1, arr: "[1,2,0,4,3,0,5,0]" } },
            { text: "i=1: value 2 non-zero, place at insertPos 1.", highlights: { arr: { current: [1], leader: [0,1] } }, vars: { insertPos: 2, arr: "[1,2,0,4,3,0,5,0]" } },
            { text: "i=3: value 4 non-zero, place at insertPos 2.", highlights: { arr: { current: [3], leader: [0,1,2] } }, vars: { insertPos: 3, arr: "[1,2,4,4,3,0,5,0]" } },
            { text: "i=4,6: place 3 and 5; then fill rest with zeros.", highlights: { arr: { leader: [0,1,2,3,4] } }, vars: { insertPos: 5, arr: "[1,2,4,3,5,0,5,0]" } },
            { text: "Final array after filling zeros.", highlights: { arr: { leader: [0,1,2,3,4] } }, vars: { result: "[1,2,4,3,5,0,0,0]" } }
          ]
        }
      },
      {
        id: "rotate-array",
        title: "Rotate Array",
        topic: "Arrays",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/rotate-array-by-n-elements-1587115621/1",
        problem: `Given an array arr[], rotate the array to the left (counter-clockwise) by d steps. Do the change in place.`,
        examples: [
          { input: `arr = [1, 2, 3, 4, 5], d = 2`, output: `[3, 4, 5, 1, 2]` },
          { input: `arr = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20], d = 3`, output: `[8, 10, 12, 14, 16, 18, 20, 2, 4, 6]` }
        ],
        solution: `class Solution {
    static void rotateArr(int[] arr, int d) {
        int n = arr.length;
        d = d % n; // handle d >= n
        if (d == 0) return;

        // Reversal algorithm for left rotation by d.
        reverse(arr, 0, d - 1);   // reverse first d elements
        reverse(arr, d, n - 1);   // reverse remaining elements
        reverse(arr, 0, n - 1);   // reverse whole array
    }

    static void reverse(int[] arr, int l, int r) {
        while (l < r) {
            int temp = arr[l];
            arr[l] = arr[r];
            arr[r] = temp;
            l++;
            r--;
        }
    }
}

/*
Example walkthrough:
arr = [1,2,3,4,5], d=2

reverse(0,1): [2,1,3,4,5]
reverse(2,4): [2,1,5,4,3]
reverse(0,4): [3,4,5,1,2]

Output: [3,4,5,1,2]
*/`,
        notes: `Time: O(n), Space: O(1). Reversal algorithm; uses in-place swaps.`,
        animation: {
          description: "Left rotate by d using three reversals.",
          rows: [{ label: "arr", values: [1, 2, 3, 4, 5] }],
          steps: [
            { text: "Initial array, d=2.", highlights: { arr: { compare: [0,1,2,3,4] } }, vars: { arr: "[1,2,3,4,5]", d: 2 } },
            { text: "Reverse first d elements [0..1]: [1,2] -> [2,1].", highlights: { arr: { current: [0,1] } }, vars: { arr: "[2,1,3,4,5]" } },
            { text: "Reverse remaining [2..4]: [3,4,5] -> [5,4,3].", highlights: { arr: { current: [2,3,4] } }, vars: { arr: "[2,1,5,4,3]" } },
            { text: "Reverse whole array [0..4].", highlights: { arr: { leader: [0,1,2,3,4] } }, vars: { result: "[3,4,5,1,2]" } }
          ]
        }
      },
      {
        id: "maximum-circular-subarray-sum",
        title: "Maximum Circular Subarray Sum",
        topic: "Arrays",
        difficulty: "Hard",
        source: "https://www.geeksforgeeks.org/dsa/maximum-contiguous-circular-sum/",
        problem: `Given a circular array arr[], find the maximum sum of a non-empty subarray. The subarray can wrap around the end to the beginning.`,
        examples: [
          { input: `arr = [8, -8, 9, -9, 10, -11, 12]`, output: `22`, explanation: `Subarray [12, 8, -8, 9, -9, 10] wraps around.` },
          { input: `arr = [10, -3, -4, 7, 6, 5, -4, -1]`, output: `23` }
        ],
        solution: `class Solution {
    public int maxCircularSum(int[] arr) {
        int total = 0;
        int maxEnding = arr[0], maxSoFar = arr[0]; // Kadane for max
        int minEnding = arr[0], minSoFar = arr[0]; // Kadane for min

        for (int i = 0; i < arr.length; i++) {
            total += arr[i];
            if (i > 0) {
                maxEnding = Math.max(arr[i], maxEnding + arr[i]);
                maxSoFar = Math.max(maxSoFar, maxEnding);

                minEnding = Math.min(arr[i], minEnding + arr[i]);
                minSoFar = Math.min(minSoFar, minEnding);
            }
        }

        // If all numbers are negative, maxSoFar is answer.
        if (maxSoFar < 0) return maxSoFar;

        // Max of normal subarray and circular subarray (total - minSubarray).
        return Math.max(maxSoFar, total - minSoFar);
    }
}

/*
Example walkthrough:
arr = [8,-8,9,-9,10,-11,12]

Normal max (Kadane): 12
Total sum: 11
Min subarray sum: -11 (from -8,9,-9,10,-11 => -9? actually min subarray is -11 at index 5)
Computed minSoFar gives minimum contiguous sum; circular max = total-minSoFar.
Result: 22
*/`,
        notes: `Time: O(n), Space: O(1). Combines normal Kadane max and min subarray for wrap-around case.`,
        animation: {
          description: "Answer is max(normal Kadane max, total - min subarray sum).",
          rows: [{ label: "arr", values: [8, -8, 9, -9, 10, -11, 12] }],
          steps: [
            { text: "Normal Kadane finds max contiguous sum = 12.", highlights: { arr: { leader: [6] } }, vars: { maxNormal: 12 } },
            { text: "Compute total sum of array = 11.", highlights: { arr: { compare: [0,1,2,3,4,5,6] } }, vars: { total: 11 } },
            { text: "Find min contiguous subarray sum = -11 (element -11).", highlights: { arr: { current: [5] } }, vars: { minSubarray: -11 } },
            { text: "Circular candidate = total - minSubarray = 11 - (-11) = 22.", highlights: { arr: { leader: [6,0,1,2,3,4] } }, vars: { circular: 22 } },
            { text: "Result = max(12, 22) = 22.", highlights: { arr: { leader: [6,0,1,2,3,4] } }, vars: { result: 22 } }
          ]
        }
      },
      {
        id: "majority-element-practice",
        title: "Majority Element",
        topic: "Arrays",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/majority-element-1587115620/1",
        problem: `Given an array arr[], find the majority element. A majority element appears more than floor(n/2) times. If none exists, return -1.`,
        examples: [
          { input: `arr = [3, 1, 3, 3, 2]`, output: `3` },
          { input: `arr = [7]`, output: `7` },
          { input: `arr = [2, 13]`, output: `-1` }
        ],
        solution: `class Solution {
    int majorityElement(int[] arr) {
        // Phase 1: Boyer-Moore voting to find candidate.
        int candidate = 0, count = 0;
        for (int num : arr) {
            if (count == 0) {
                candidate = num; // pick new candidate
            }
            count += (num == candidate) ? 1 : -1;
        }

        // Phase 2: verify candidate actually appears > n/2 times.
        int freq = 0;
        for (int num : arr) {
            if (num == candidate) freq++;
        }
        return freq > arr.length / 2 ? candidate : -1;
    }
}

/*
Example walkthrough:
arr = [3,1,3,3,2]

Phase 1:
num=3: count==0 -> cand=3, count=1
num=1: different -> count=0
num=3: count==0 -> cand=3, count=1
num=3: same      -> count=2
num=2: different -> count=1
candidate=3

Phase 2: freq of 3 is 3 > 2 -> return 3
*/`,
        notes: `Time: O(n), Space: O(1). Boyer-Moore Majority Vote algorithm.`,
        animation: {
          description: "Boyer-Moore: pick candidate, then verify frequency.",
          rows: [{ label: "arr", values: [3, 1, 3, 3, 2] }],
          steps: [
            { text: "num=3, count=0 -> candidate=3, count=1.", highlights: { arr: { current: [0] } }, vars: { candidate: 3, count: 1 } },
            { text: "num=1 differs -> count becomes 0.", highlights: { arr: { current: [1] } }, vars: { candidate: 3, count: 0 } },
            { text: "num=3, count=0 -> candidate=3, count=1.", highlights: { arr: { current: [2] } }, vars: { candidate: 3, count: 1 } },
            { text: "num=3 same -> count=2. num=2 differs -> count=1.", highlights: { arr: { current: [4] } }, vars: { candidate: 3, count: 1 } },
            { text: "Verify: 3 appears 3 times > 5/2. Majority is 3.", highlights: { arr: { leader: [0,2,3] } }, vars: { result: 3 } }
          ]
        }
      },
      {
        id: "smallest-positive-missing-number",
        title: "Smallest Positive Missing Number",
        topic: "Arrays",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/smallest-positive-missing-number-1587115621/1",
        problem: `Given an array arr[], find the smallest positive number missing from the array.`,
        examples: [
          { input: `arr = [2, -3, 4, 1, 1, 7]`, output: `3` },
          { input: `arr = [5, 3, 2, 5, 1]`, output: `4` },
          { input: `arr = [-8, 0, -1, -4, -3]`, output: `1` }
        ],
        solution: `class Solution {
    public int missingNumber(int[] arr) {
        int n = arr.length;

        // Place each value x in range [1,n] at index x-1 using index marking/cyclic placement.
        for (int i = 0; i < n; i++) {
            while (arr[i] >= 1 && arr[i] <= n && arr[arr[i] - 1] != arr[i]) {
                int correctIdx = arr[i] - 1;
                int temp = arr[correctIdx];
                arr[correctIdx] = arr[i];
                arr[i] = temp;
            }
        }

        // First index where arr[i] != i+1 gives missing positive.
        for (int i = 0; i < n; i++) {
            if (arr[i] != i + 1) return i + 1;
        }
        return n + 1;
    }
}

/*
Example walkthrough:
arr = [2,-3,4,1,1,7]

After cyclic placement: [1,2,-3,4,1,7]
Index 0 has 1 ok, index 1 has 2 ok, index 2 has -3 != 3
Missing smallest positive = 3

Output: 3
*/`,
        notes: `Time: O(n), Space: O(1). Cyclic placement/index mapping for 1..n.`,
        animation: {
          description: "Place numbers 1..n at their correct index, then find first mismatch.",
          rows: [{ label: "arr", values: [1, 2, -3, 4, 1, 7] }, { label: "idx", values: [1, 2, 3, 4, 5, 6] }],
          steps: [
            { text: "After cyclic placement, array becomes [1,2,-3,4,1,7].", highlights: { arr: { leader: [0,1,3] } }, vars: { arr: "[1,2,-3,4,1,7]" } },
            { text: "Check index 0: value 1 == 1, ok.", highlights: { arr: { current: [0] }, idx: { compare: [0] } }, vars: { expected: 1, actual: 1 } },
            { text: "Check index 1: value 2 == 2, ok.", highlights: { arr: { current: [1] }, idx: { compare: [1] } }, vars: { expected: 2, actual: 2 } },
            { text: "Check index 2: value -3 != 3, missing positive found.", highlights: { arr: { current: [2] }, idx: { compare: [2] } }, vars: { expected: 3, actual: -3, result: 3 } }
          ]
        }
      },
      {
        id: "happiest-triplet",
        title: "Happiest Triplet / Smallest Difference Triplet",
        topic: "Arrays",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/happiest-triplet2921/1",
        problem: `Given three arrays of same size, pick one element from each array to form a triplet such that (max - min) of the triplet is minimum. If tie, choose triplet with larger sum.`,
        examples: [
          { input: `a=[5,2,8], b=[10,7,12], c=[9,14,6]`, output: `[7, 6, 5]`, explanation: `Difference 2 is minimum; triplet shown in decreasing order as per GFG.` }
        ],
        solution: `class Solution {
    int[] smallestDiff(int[] a, int[] b, int[] c) {
        Arrays.sort(a);
        Arrays.sort(b);
        Arrays.sort(c);
        int i = 0, j = 0, k = 0;
        int n = a.length;
        int bestDiff = Integer.MAX_VALUE, bestSum = Integer.MAX_VALUE;
        int[] best = new int[3];

        while (i < n && j < n && k < n) {
            int minVal = Math.min(a[i], Math.min(b[j], c[k]));
            int maxVal = Math.max(a[i], Math.max(b[j], c[k]));
            int diff = maxVal - minVal;
            int sum = a[i] + b[j] + c[k];

            if (diff < bestDiff || (diff == bestDiff && sum > bestSum)) {
                bestDiff = diff;
                bestSum = sum;
                best[0] = a[i]; best[1] = b[j]; best[2] = c[k];
            }

            // Move pointer of minimum value to try reducing difference.
            if (minVal == a[i]) i++;
            else if (minVal == b[j]) j++;
            else k++;
        }

        Arrays.sort(best);
        // return in decreasing order for GFG format
        return new int[]{best[2], best[1], best[0]};
    }
}

/*
Example walkthrough:
a=[2,5,8], b=[7,10,12], c=[6,9,14]
i=j=k=0: triplet (2,7,6), diff=5, move i (min 2)
i=1,j=0,k=0: (5,7,6), diff=2, best, move i (min 5)
...
Best triplet has difference 2: [5,6,7] => output [7,6,5]
*/`,
        notes: `Time: O(n log n), Space: O(1) extra. Sort arrays and use three pointers, advancing min pointer.`,
        animation: {
          description: "Sort all arrays, use 3 pointers, advance pointer at minimum value.",
          rows: [{ label: "a", values: [2, 5, 8] }, { label: "b", values: [7, 10, 12] }, { label: "c", values: [6, 9, 14] }],
          steps: [
            { text: "Sorted arrays. i=j=k=0: values (2,7,6), diff=5.", highlights: { a: { current: [0] }, b: { current: [0] }, c: { current: [0] } }, vars: { diff: 5, best: "(2,7,6)" } },
            { text: "Min is 2 in a, move i. i=1: (5,7,6), diff=2, new best.", highlights: { a: { current: [1] }, b: { current: [0] }, c: { current: [0] } }, vars: { diff: 2, best: "(5,7,6)" } },
            { text: "Min is 5 in a, move i. i=2: (8,7,6), diff=2, sum not better.", highlights: { a: { current: [2] }, b: { current: [0] }, c: { current: [0] } }, vars: { diff: 2, best: "(5,7,6)" } },
            { text: "Continue pointers; best remains diff 2. Return [7,6,5].", highlights: { a: { leader: [1] }, b: { leader: [0] }, c: { leader: [0] } }, vars: { result: "[7,6,5]" } }
          ]
        }
      },
      {
        id: "next-permutation",
        title: "Next Permutation",
        topic: "Arrays",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/next-permutation5226/1",
        problem: `Given an array of integers representing a permutation, rearrange it into the next lexicographically greater permutation. If not possible, rearrange to the lowest possible order (sorted ascending).`,
        examples: [
          { input: `arr = [2, 4, 1, 7, 5, 0]`, output: `[2, 4, 5, 0, 1, 7]` },
          { input: `arr = [3, 2, 1]`, output: `[1, 2, 3]` }
        ],
        solution: `class Solution {
    void nextPermutation(int[] arr) {
        int n = arr.length;

        // 1) Find pivot: first index from right where arr[i] < arr[i+1].
        int pivot = -1;
        for (int i = n - 2; i >= 0; i--) {
            if (arr[i] < arr[i + 1]) {
                pivot = i;
                break;
            }
        }

        // If no pivot, array is descending -> reverse whole array.
        if (pivot == -1) {
            reverse(arr, 0, n - 1);
            return;
        }

        // 2) Find rightmost element greater than pivot.
        for (int i = n - 1; i > pivot; i--) {
            if (arr[i] > arr[pivot]) {
                swap(arr, i, pivot);
                break;
            }
        }

        // 3) Reverse suffix after pivot to get smallest order.
        reverse(arr, pivot + 1, n - 1);
    }

    void swap(int[] arr, int i, int j) {
        int t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }

    void reverse(int[] arr, int l, int r) {
        while (l < r) { swap(arr, l++, r--); }
    }
}

/*
Example walkthrough:
arr = [2,4,1,7,5,0]

Step 1: pivot at index 2 (1 < 7)
Step 2: rightmost > 1 is 5 at index 4 -> swap => [2,4,5,7,1,0]
Step 3: reverse suffix after index 2 => [2,4,5,0,1,7]

Output: [2,4,5,0,1,7]
*/`,
        notes: `Time: O(n), Space: O(1). Pivot + swap with next greater from right + reverse suffix.`,
        animation: {
          description: "Find pivot, swap with next greater on right, reverse suffix.",
          rows: [{ label: "arr", values: [2, 4, 1, 7, 5, 0] }],
          steps: [
            { text: "Find pivot from right: index 2 (1 < 7).", highlights: { arr: { current: [2], compare: [3] } }, vars: { pivot: 2, "arr[pivot]": 1 } },
            { text: "Find rightmost element > 1: index 4 (value 5). Swap.", highlights: { arr: { current: [2, 4] } }, vars: { arr: "[2,4,5,7,1,0]" } },
            { text: "Reverse suffix after pivot (indices 3..5).", highlights: { arr: { leader: [3,4,5] } }, vars: { suffix: "[7,1,0]->[0,1,7]" } },
            { text: "Next permutation result.", highlights: { arr: { leader: [0,1,2,3,4,5] } }, vars: { result: "[2,4,5,0,1,7]" } }
          ]
        }
      },
      {
        id: "stock-buy-and-sell-limit-1",
        title: "Stock Buy and Sell (Limit of 1)",
        topic: "Arrays",
        difficulty: "Easy",
        source: "https://www.geeksforgeeks.org/problems/buy-stock-2/1",
        problem: `Given an array prices[] where prices[i] is the stock price on day i, find the maximum profit you can achieve by making at most one transaction (buy once and sell once). Return 0 if no profit is possible.`,
        examples: [
          { input: `prices = [7, 10, 1, 3, 6, 9, 2]`, output: `8`, explanation: `Buy at 1, sell at 9.` },
          { input: `prices = [7, 6, 4, 3, 1]`, output: `0` }
        ],
        solution: `class Solution {
    public int maximumProfit(int[] prices) {
        int minPrice = Integer.MAX_VALUE; // minimum price so far (best day to buy)
        int maxProfit = 0;

        for (int price : prices) {
            // Update minimum buying price.
            if (price < minPrice) {
                minPrice = price;
            } else {
                // Check profit if sold today.
                maxProfit = Math.max(maxProfit, price - minPrice);
            }
        }
        return maxProfit;
    }
}

/*
Example walkthrough:
prices = [7,10,1,3,6,9,2]

7:  minPrice=7, profit=0
10: profit=max(0,10-7)=3
1:  minPrice=1
3:  profit=max(3,3-1)=3
6:  profit=max(3,6-1)=5
9:  profit=max(5,9-1)=8
2:  profit=max(8,2-1)=8

Output: 8
*/`,
        notes: `Time: O(n), Space: O(1). Track prefix minimum price and best profit so far.`,
        animation: {
          description: "Track minimum price seen so far; compute profit if sold today.",
          rows: [{ label: "price", values: [7, 10, 1, 3, 6, 9, 2] }],
          steps: [
            { text: "Day 0: price 7, minPrice=7, maxProfit=0.", highlights: { price: { current: [0] } }, vars: { minPrice: 7, maxProfit: 0 } },
            { text: "Day 1: price 10, profit 10-7=3.", highlights: { price: { current: [1], compare: [0] } }, vars: { minPrice: 7, maxProfit: 3 } },
            { text: "Day 2: price 1 is new minPrice.", highlights: { price: { current: [2], leader: [2] } }, vars: { minPrice: 1, maxProfit: 3 } },
            { text: "Day 5: price 9, profit 9-1=8 (best).", highlights: { price: { current: [5], leader: [2] } }, vars: { minPrice: 1, maxProfit: 8 } },
            { text: "End. Maximum profit with one transaction is 8.", highlights: { price: { leader: [2,5] } }, vars: { result: 8 } }
          ]
        }
      },
      {
        id: "maximum-occurred-in-n-ranges",
        title: "Maximum Occurred in N Ranges",
        topic: "Arrays",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/maximum-occured-integer4602/1",
        problem: `Given n ranges [l, r], find the maximum occurred integer in all ranges. If multiple, return the smallest one.`,
        examples: [
          { input: `ranges = [[1,6],[3,9],[2,8]]`, output: `3`, explanation: `3 appears in all ranges.` }
        ],
        solution: `class Solution {
    public int maxOccured(int[][] ranges) {
        int maxR = 0;
        for (int[] r : ranges) maxR = Math.max(maxR, r[1]);

        int[] freq = new int[maxR + 2]; // difference array
        for (int[] r : ranges) {
            freq[r[0]] += 1;      // range starts
            freq[r[1] + 1] -= 1;  // range ends after r[1]
        }

        int maxCount = 0, curr = 0, ans = 0;
        for (int i = 0; i <= maxR; i++) {
            curr += freq[i]; // prefix sum gives occurrences at i
            if (curr > maxCount) {
                maxCount = curr;
                ans = i;
            }
        }
        return ans;
    }
}

/*
Example walkthrough:
ranges = [1,6],[3,9],[2,8]

diff: +1 at 1, -1 at 7, +1 at 3, -1 at 10, +1 at 2, -1 at 9
prefix counts by i: 1:1,2:2,3:3,4:3,5:3,6:3,7:2,8:2,9:1

Max count is 3 at i=3.
Output: 3
*/`,
        notes: `Time: O(n + maxR), Space: O(maxR). Difference array + prefix sum sweep.`,
        animation: {
          description: "Difference array marks range starts/ends; prefix sum gives occurrences.",
          rows: [{ label: "i", values: [1, 2, 3, 4, 5, 6, 7, 8, 9] }, { label: "cnt", values: [1, 2, 3, 3, 3, 3, 2, 2, 1] }],
          steps: [
            { text: "Apply difference updates for ranges [1,6],[3,9],[2,8].", highlights: { i: { compare: [0,1,2,5,7,8] } }, vars: { ranges: "3 ranges" } },
            { text: "Prefix sum gives counts: 1,2,3,3,3,3,2,2,1.", highlights: { cnt: { leader: [0,1,2,3,4,5,6,7,8] } }, vars: { counts: "computed" } },
            { text: "Maximum count is 3 at smallest index i=3.", highlights: { i: { current: [2] }, cnt: { leader: [2] } }, vars: { maxCount: 3, result: 3 } }
          ]
        }
      },
      {
        id: "count-substrings-with-abc",
        title: "Count Substrings with a, b and c",
        topic: "Strings",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/count-substring/1",
        problem: `Given a string consisting of only 'a', 'b', and 'c', count the number of substrings that contain at least one occurrence of all three characters.`,
        examples: [
          { input: `s = "abcabc"`, output: `10` },
          { input: `s = "aaacb"`, output: `3` }
        ],
        solution: `class Solution {
    public int countSubstring(String s) {
        int n = s.length();
        int[] last = {-1, -1, -1}; // last index of a,b,c
        int ans = 0;

        for (int i = 0; i < n; i++) {
            char ch = s.charAt(i);
            last[ch - 'a'] = i; // update last seen index

            // If all a,b,c seen, substrings ending at i starting from 0..min(last) are valid.
            int minLast = Math.min(last[0], Math.min(last[1], last[2]));
            if (minLast != -1) {
                ans += minLast + 1;
            }
        }
        return ans;
    }
}

/*
Example walkthrough:
s = "aaacb"

i=0 'a': last=[0,-1,-1], min=-1
i=1 'a': last=[1,-1,-1]
i=2 'a': last=[2,-1,-1]
i=3 'c': last=[2,-1,3]
i=4 'b': last=[2,4,3], min=2 -> ans += 3

Output: 3
*/`,
        notes: `Time: O(n), Space: O(1). Track last seen positions of a,b,c.`,
        animation: {
          description: "Track last seen index of a,b,c; add min(lastA,lastB,lastC)+1.",
          rows: [{ label: "s", values: ["a","a","a","c","b"] }],
          steps: [
            { text: "i=0..2 see 'a's: lastA moves, b/c missing.", highlights: { s: { compare: [0,1,2] } }, vars: { lastA: 2, lastB: -1, lastC: -1, ans: 0 } },
            { text: "i=3 sees 'c': lastC=3, still missing b.", highlights: { s: { current: [3] } }, vars: { lastA: 2, lastB: -1, lastC: 3, ans: 0 } },
            { text: "i=4 sees 'b': lastB=4, min(last)=2, ans+=3.", highlights: { s: { current: [4], leader: [0,1,2] } }, vars: { lastA: 2, lastB: 4, lastC: 3, minLast: 2, ans: 3 } },
            { text: "All substrings ending at 4 starting 0..2 are valid. Result 3.", highlights: { s: { leader: [0,1,2,3,4] } }, vars: { result: 3 } }
          ]
        }
      },
      {
        id: "buildings-receiving-sunlight",
        title: "Buildings Receiving Sunlight",
        topic: "Arrays",
        difficulty: "Easy",
        source: "https://www.geeksforgeeks.org/problems/buildings-receiving-sunlight3032/1",
        problem: `Given heights of buildings in a row, sunlight comes from the left. Count how many buildings receive sunlight. A building receives sunlight if it is taller than all buildings to its left.`,
        examples: [
          { input: `arr = [7, 4, 8, 2, 9]`, output: `3`, explanation: `Buildings with heights 7, 8, 9 receive sunlight.` }
        ],
        solution: `class Solution {
    public int longest(int[] arr) {
        int count = 0;
        int maxLeft = -1; // prefix max from left

        for (int i = 0; i < arr.length; i++) {
            // If current building is taller than all on left, it gets sunlight.
            if (arr[i] > maxLeft) {
                count++;
                maxLeft = arr[i]; // update prefix maximum
            }
        }
        return count;
    }
}

/*
Example walkthrough:
arr = [7,4,8,2,9], maxLeft=-1, count=0

i=0,7>-1  -> count=1, maxLeft=7
i=1,4>7   -> no
i=2,8>7   -> count=2, maxLeft=8
i=3,2>8   -> no
i=4,9>8   -> count=3, maxLeft=9

Output: 3
*/`,
        notes: `Time: O(n), Space: O(1). Prefix maximum from left.`,
        animation: {
          description: "Count buildings taller than all previous (prefix max from left).",
          rows: [{ label: "arr", values: [7, 4, 8, 2, 9] }],
          steps: [
            { text: "i=0: 7 > -1, receives sunlight. maxLeft=7.", highlights: { arr: { current: [0], leader: [0] } }, vars: { maxLeft: 7, count: 1 } },
            { text: "i=1: 4 > 7 is false, blocked.", highlights: { arr: { current: [1], leader: [0] } }, vars: { maxLeft: 7, count: 1 } },
            { text: "i=2: 8 > 7, receives sunlight. maxLeft=8.", highlights: { arr: { current: [2], leader: [0,2] } }, vars: { maxLeft: 8, count: 2 } },
            { text: "i=3: 2 > 8 false. i=4: 9 > 8 true, receives sunlight.", highlights: { arr: { current: [4], leader: [0,2,4] } }, vars: { maxLeft: 9, count: 3, result: 3 } }
          ]
        }
      },
      {
        id: "distinct-adjacent-element",
        title: "Distinct Adjacent Element",
        topic: "Arrays",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/distinct-adjacent-element2121/1",
        problem: `Given an array arr[], check if it is possible to rearrange elements so that no two adjacent elements are the same.`,
        examples: [
          { input: `arr = [1, 1, 2, 2, 3]`, output: `true` },
          { input: `arr = [1, 1, 1, 2]`, output: `false` }
        ],
        solution: `class Solution {
    public boolean distinctAdjacentElement(int[] arr) {
        int n = arr.length;
        HashMap<Integer, Integer> freq = new HashMap<>();

        // Count frequency of each element.
        for (int x : arr) {
            freq.put(x, freq.getOrDefault(x, 0) + 1);
        }

        int maxFreq = 0;
        for (int f : freq.values()) maxFreq = Math.max(maxFreq, f);

        // If most frequent element can fit in alternate positions, answer is true.
        // Condition: maxFreq <= (n + 1) / 2
        return maxFreq <= (n + 1) / 2;
    }
}

/*
Example walkthrough:
arr = [1,1,2,2,3], n=5
freq: {1:2,2:2,3:1}, maxFreq=2
(n+1)/2 = 3, 2 <= 3 => true

arr = [1,1,1,2], n=4
freq: {1:3,2:1}, maxFreq=3
(n+1)/2 = 2, 3 <= 2 => false
*/`,
        notes: `Time: O(n), Space: O(n). Frequency check: max frequency must fit in alternate slots.`,
        animation: {
          description: "Check if max frequency can be placed in alternate positions.",
          rows: [{ label: "arr", values: [1, 1, 2, 2, 3] }],
          steps: [
            { text: "Count frequencies: 1->2, 2->2, 3->1.", highlights: { arr: { compare: [0,1,2,3,4] } }, vars: { freq: "{1:2,2:2,3:1}" } },
            { text: "maxFreq = 2, n = 5, allowed = (5+1)/2 = 3.", highlights: { arr: { leader: [0,1] } }, vars: { maxFreq: 2, allowed: 3 } },
            { text: "2 <= 3, so rearrangement is possible. Example: [1,2,1,3,2].", highlights: { arr: { leader: [0,1,2,3,4] } }, vars: { result: "true" } }
          ]
        }
      }
    ]
  },
  {
    id: "two-d-array",
    title: "Class 2 - 2D Array",
    questions: [
      {
        id: "boundary-traversal-of-matrix",
        title: "Boundary Traversal of Matrix",
        topic: "2D Array",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/boundary-traversal-of-matrix-1587115620/1",
        problem: `Given a matrix mat[][] of size n x m, traverse the boundary elements of the matrix in clockwise order starting from the top-left element.
Return the boundary traversal as a list/array.`,
        examples: [
          {
            input: `mat = [[1, 2, 3, 4],
        [5, 6, 7, 8],
        [9, 10, 11, 12]]`,
            output: `[1, 2, 3, 4, 8, 12, 11, 10, 9, 5]`,
            explanation: `Top row -> right column -> bottom row (reverse) -> left column (upwards), without repeating corners.`
          }
        ],
        solution: `class Solution {
    public ArrayList<Integer> boundaryTraversal(int[][] mat) {
        ArrayList<Integer> ans = new ArrayList<>();
        int n = mat.length;
        if (n == 0) return ans;
        int m = mat[0].length;

        // Case 1: single row -> print whole row.
        if (n == 1) {
            for (int j = 0; j < m; j++) ans.add(mat[0][j]);
            return ans;
        }

        // Case 2: single column -> print whole column.
        if (m == 1) {
            for (int i = 0; i < n; i++) ans.add(mat[i][0]);
            return ans;
        }

        // 1) Top row: left to right.
        for (int j = 0; j < m; j++) {
            ans.add(mat[0][j]);
        }

        // 2) Right column: top+1 to bottom-1.
        for (int i = 1; i < n - 1; i++) {
            ans.add(mat[i][m - 1]);
        }

        // 3) Bottom row: right to left.
        for (int j = m - 1; j >= 0; j--) {
            ans.add(mat[n - 1][j]);
        }

        // 4) Left column: bottom-1 to top+1.
        for (int i = n - 2; i > 0; i--) {
            ans.add(mat[i][0]);
        }

        return ans;
    }
}

/*
Example walkthrough:
Input:
mat = [
  [1,  2,  3,  4],
  [5,  6,  7,  8],
  [9, 10, 11, 12]
]
n=3, m=4

1) Top row (left->right):      [1,2,3,4]
2) Right col (row 1 only):     +[8]        => [1,2,3,4,8]
3) Bottom row (right->left):   +[12,11,10,9] => [1,2,3,4,8,12,11,10,9]
4) Left col (row 1 upwards):   +[5]        => [1,2,3,4,8,12,11,10,9,5]

Output: [1,2,3,4,8,12,11,10,9,5]
*/`,
        notes: `Time: O(n*m) in worst degenerate case, effectively O(n+m) boundary elements. Space: O(1) extra excluding output.`,
        animation: {
          description: `Traverse top row, right column, bottom row, left column in clockwise order.`,
          rows: [
            {
              label: `r0`,
              values: [1, 2, 3, 4]
            },
            {
              label: `r1`,
              values: [5, 6, 7, 8]
            },
            {
              label: `r2`,
              values: [9, 10, 11, 12]
            }
          ],
          steps: [
            {
              text: `Traverse top row left to right: 1,2,3,4.`,
              highlights: {
                r0: {
                  leader: [0, 1, 2, 3]
                }
              },
              vars: {
                output: `[1,2,3,4]`
              }
            },
            {
              text: `Traverse right column top to bottom (middle row): 8.`,
              highlights: {
                r0: {
                  leader: [0, 1, 2, 3]
                },
                r1: {
                  leader: [3]
                }
              },
              vars: {
                output: `[1,2,3,4,8]`
              }
            },
            {
              text: `Traverse bottom row right to left: 12,11,10,9.`,
              highlights: {
                r0: {
                  leader: [0, 1, 2, 3]
                },
                r1: {
                  leader: [3]
                },
                r2: {
                  leader: [0, 1, 2, 3]
                }
              },
              vars: {
                output: `[1,2,3,4,8,12,11,10,9]`
              }
            },
            {
              text: `Traverse left column bottom to top (middle row): 5.`,
              highlights: {
                r0: {
                  leader: [0, 1, 2, 3]
                },
                r1: {
                  leader: [0, 3]
                },
                r2: {
                  leader: [0, 1, 2, 3]
                }
              },
              vars: {
                output: `[1,2,3,4,8,12,11,10,9,5]`
              }
            }
          ]
        }
      },
      {
        id: "spiral-traversal-of-matrix",
        title: "Spiral Traversal of Matrix",
        topic: "2D Array",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/spirally-traversing-a-matrix-1587115621/1?itm_source=geeksforgeeks&itm_medium=article&itm_campaign=practice_card",
        problem: `Given a matrix mat[][], return the elements of the matrix in spiral order.`,
        examples: [
          {
            input: `mat = [[1, 2, 3],
        [4, 5, 6],
        [7, 8, 9]]`,
            output: `[1, 2, 3, 6, 9, 8, 7, 4, 5]`
          },
          {
            input: `mat = [[1, 2, 3, 4],
        [5, 6, 7, 8],
        [9, 10, 11, 12]]`,
            output: `[1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]`
          }
        ],
        solution: `class Solution {
    public ArrayList<Integer> spirallyTraverse(int[][] mat) {
        ArrayList<Integer> ans = new ArrayList<>();
        if (mat.length == 0) return ans;

        int top = 0;
        int bottom = mat.length - 1;
        int left = 0;
        int right = mat[0].length - 1;

        // Move boundaries inward after traversing each side.
        while (top <= bottom && left <= right) {
            // 1) Traverse top row: left -> right.
            for (int j = left; j <= right; j++) {
                ans.add(mat[top][j]);
            }
            top++;

            // 2) Traverse right column: top -> bottom.
            for (int i = top; i <= bottom; i++) {
                ans.add(mat[i][right]);
            }
            right--;

            // 3) Traverse bottom row: right -> left (if row remains).
            if (top <= bottom) {
                for (int j = right; j >= left; j--) {
                    ans.add(mat[bottom][j]);
                }
                bottom--;
            }

            // 4) Traverse left column: bottom -> top (if column remains).
            if (left <= right) {
                for (int i = bottom; i >= top; i--) {
                    ans.add(mat[i][left]);
                }
                left++;
            }
        }

        return ans;
    }
}

/*
Example walkthrough:
Input:
mat = [
  [1,2,3],
  [4,5,6],
  [7,8,9]
]

top=0,bottom=2,left=0,right=2

Round 1:
  top row:    1,2,3        top becomes 1
  right col:  6,9          right becomes 1
  bottom row: 8,7          bottom becomes 1
  left col:   4            left becomes 1

Round 2 (top==bottom==1, left==right==1):
  top row:    5            top becomes 2 -> loop ends

Output: [1,2,3,6,9,8,7,4,5]
*/`,
        notes: `Time: O(n*m), Space: O(1) extra excluding output. Boundary pointers define the current layer.`,
        animation: {
          description: `Move boundaries inward: top row, right col, bottom row, left col.`,
          rows: [
            {
              label: `r0`,
              values: [1, 2, 3]
            },
            {
              label: `r1`,
              values: [4, 5, 6]
            },
            {
              label: `r2`,
              values: [7, 8, 9]
            }
          ],
          steps: [
            {
              text: `Top row left to right: 1,2,3. top becomes 1.`,
              highlights: {
                r0: {
                  leader: [0, 1, 2]
                }
              },
              vars: {
                top: 1,
                bottom: 2,
                left: 0,
                right: 2,
                output: `[1,2,3]`
              }
            },
            {
              text: `Right column top to bottom: 6,9. right becomes 1.`,
              highlights: {
                r0: {
                  leader: [0, 1, 2]
                },
                r1: {
                  leader: [2]
                },
                r2: {
                  leader: [2]
                }
              },
              vars: {
                top: 1,
                bottom: 2,
                left: 0,
                right: 1,
                output: `[1,2,3,6,9]`
              }
            },
            {
              text: `Bottom row right to left: 8,7. bottom becomes 1.`,
              highlights: {
                r0: {
                  leader: [0, 1, 2]
                },
                r1: {
                  leader: [2]
                },
                r2: {
                  leader: [0, 1, 2]
                }
              },
              vars: {
                top: 1,
                bottom: 1,
                left: 0,
                right: 1,
                output: `[1,2,3,6,9,8,7]`
              }
            },
            {
              text: `Left column bottom to top: 4. left becomes 1.`,
              highlights: {
                r0: {
                  leader: [0, 1, 2]
                },
                r1: {
                  leader: [0, 2]
                },
                r2: {
                  leader: [0, 1, 2]
                }
              },
              vars: {
                top: 1,
                bottom: 1,
                left: 1,
                right: 1,
                output: `[1,2,3,6,9,8,7,4]`
              }
            },
            {
              text: `Last remaining element: 5. Spiral complete.`,
              highlights: {
                r0: {
                  leader: [0, 1, 2]
                },
                r1: {
                  leader: [0, 1, 2]
                },
                r2: {
                  leader: [0, 1, 2]
                }
              },
              vars: {
                output: `[1,2,3,6,9,8,7,4,5]`
              }
            }
          ]
        }
      }
    ],
    practiceQuestions: [
      {
        id: "matrix-in-snake-pattern",
        title: "Matrix in Snake Pattern",
        topic: "2D Array",
        difficulty: "Easy",
        source: "https://www.geeksforgeeks.org/problems/print-matrix-in-snake-pattern-1587115621/1",
        problem: `Given a matrix of size n x n, print the matrix in snake pattern. Even-indexed rows are printed left to right, odd-indexed rows are printed right to left.`,
        examples: [
          { input: `mat = [[1,2,3],[4,5,6],[7,8,9]]`, output: `[1, 2, 3, 6, 5, 4, 7, 8, 9]` }
        ],
        solution: `class Solution {
    static ArrayList<Integer> snakePattern(int[][] matrix) {
        ArrayList<Integer> ans = new ArrayList<>();
        int n = matrix.length;

        for (int i = 0; i < n; i++) {
            if (i % 2 == 0) {
                // Even row: left to right.
                for (int j = 0; j < n; j++) {
                    ans.add(matrix[i][j]);
                }
            } else {
                // Odd row: right to left.
                for (int j = n - 1; j >= 0; j--) {
                    ans.add(matrix[i][j]);
                }
            }
        }
        return ans;
    }
}

/*
Example walkthrough:
mat = [[1,2,3],[4,5,6],[7,8,9]]

i=0 (even): 1,2,3
i=1 (odd):  6,5,4
i=2 (even): 7,8,9

Output: [1,2,3,6,5,4,7,8,9]
*/`,
        notes: `Time: O(n^2), Space: O(1) extra excluding output. Alternate row direction.`,
        animation: {
          description: "Even rows left-to-right, odd rows right-to-left.",
          rows: [{ label: "r0", values: [1, 2, 3] }, { label: "r1", values: [4, 5, 6] }, { label: "r2", values: [7, 8, 9] }],
          steps: [
            { text: "Row 0 (even): traverse left to right.", highlights: { r0: { leader: [0,1,2] } }, vars: { output: "[1,2,3]" } },
            { text: "Row 1 (odd): traverse right to left.", highlights: { r0: { leader: [0,1,2] }, r1: { leader: [0,1,2] } }, vars: { output: "[1,2,3,6,5,4]" } },
            { text: "Row 2 (even): traverse left to right. Done.", highlights: { r0: { leader: [0,1,2] }, r1: { leader: [0,1,2] }, r2: { leader: [0,1,2] } }, vars: { output: "[1,2,3,6,5,4,7,8,9]" } }
          ]
        }
      },
      {
        id: "transpose-of-matrix",
        title: "Transpose of Matrix",
        topic: "2D Array",
        difficulty: "Easy",
        source: "https://www.geeksforgeeks.org/problems/transpose-of-matrix-1587115621/1",
        problem: `Given a square matrix mat[][], find its transpose. Transpose means mat[i][j] becomes mat[j][i].`,
        examples: [
          { input: `mat = [[1,1,1,1],[2,2,2,2],[3,3,3,3],[4,4,4,4]]`, output: `[[1,2,3,4],[1,2,3,4],[1,2,3,4],[1,2,3,4]]` }
        ],
        solution: `class Solution {
    public void transpose(int n, int[][] mat) {
        // Swap across diagonal for square matrix.
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int temp = mat[i][j];
                mat[i][j] = mat[j][i]; // swap with mirrored element
                mat[j][i] = temp;
            }
        }
    }
}

/*
Example walkthrough:
mat = [[1,2],[3,4]], n=2

i=0,j=1: swap mat[0][1]=2 with mat[1][0]=3
Result: [[1,3],[2,4]]
*/`,
        notes: `Time: O(n^2), Space: O(1). In-place transpose for square matrix by swapping across main diagonal.`,
        animation: {
          description: "Swap mat[i][j] with mat[j][i] for j > i.",
          rows: [{ label: "r0", values: [1, 2, 3] }, { label: "r1", values: [4, 5, 6] }, { label: "r2", values: [7, 8, 9] }],
          steps: [
            { text: "Initial 3x3 matrix.", highlights: { r0: { compare: [0,1,2] }, r1: { compare: [0,1,2] }, r2: { compare: [0,1,2] } }, vars: { matrix: "[[1,2,3],[4,5,6],[7,8,9]]" } },
            { text: "Swap (0,1)<->(1,0): 2 <-> 4.", highlights: { r0: { current: [1] }, r1: { current: [0] } }, vars: { swap: "(0,1),(1,0)" } },
            { text: "Swap (0,2)<->(2,0): 3 <-> 7. Swap (1,2)<->(2,1): 6 <-> 8.", highlights: { r0: { current: [2] }, r2: { current: [0] }, r1: { compare: [2] }, r2_bak: { compare: [1] } }, vars: { result: "[[1,4,7],[2,5,8],[3,6,9]]" } },
            { text: "Transpose complete.", highlights: { r0: { leader: [0,1,2] }, r1: { leader: [0,1,2] }, r2: { leader: [0,1,2] } }, vars: { result: "[[1,4,7],[2,5,8],[3,6,9]]" } }
          ]
        }
      },
      {
        id: "rotate-matrix-by-90",
        title: "Rotate Matrix by 90",
        topic: "2D Array",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/rotate-by-90-degree-1587115621/1",
        problem: `Given a square matrix mat[][], rotate it by 90 degrees in anti-clockwise direction without using extra space.`,
        examples: [
          { input: `mat = [[1,2,3],[4,5,6],[7,8,9]]`, output: `[[3,6,9],[2,5,8],[1,4,7]]` }
        ],
        solution: `class Solution {
    static void rotateby90(int[][] mat) {
        int n = mat.length;

        // Step 1: Transpose the matrix.
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int temp = mat[i][j];
                mat[i][j] = mat[j][i];
                mat[j][i] = temp;
            }
        }

        // Step 2: Reverse each column (or reverse rows after transpose depending on direction).
        // For anti-clockwise: transpose then reverse each column.
        for (int j = 0; j < n; j++) {
            int top = 0, bottom = n - 1;
            while (top < bottom) {
                int temp = mat[top][j];
                mat[top][j] = mat[bottom][j];
                mat[bottom][j] = temp;
                top++;
                bottom--;
            }
        }
    }
}

/*
Example walkthrough:
mat = [[1,2,3],[4,5,6],[7,8,9]]

Transpose:
[[1,4,7],[2,5,8],[3,6,9]]

Reverse each column:
col0: 1,2,3 -> 3,2,1
col1: 4,5,6 -> 6,5,4
col2: 7,8,9 -> 9,8,7

Result: [[3,6,9],[2,5,8],[1,4,7]]
*/`,
        notes: `Time: O(n^2), Space: O(1). Anti-clockwise 90: transpose + reverse each column.`,
        animation: {
          description: "Anti-clockwise 90°: transpose, then reverse each column.",
          rows: [{ label: "r0", values: [1, 2, 3] }, { label: "r1", values: [4, 5, 6] }, { label: "r2", values: [7, 8, 9] }],
          steps: [
            { text: "Original matrix.", highlights: { r0: { compare: [0,1,2] }, r1: { compare: [0,1,2] }, r2: { compare: [0,1,2] } }, vars: { state: "original" } },
            { text: "After transpose: [[1,4,7],[2,5,8],[3,6,9]].", highlights: { r0: { leader: [0,1,2] }, r1: { leader: [0,1,2] }, r2: { leader: [0,1,2] } }, vars: { state: "transposed" } },
            { text: "Reverse each column to get anti-clockwise 90° result.", highlights: { r0: { leader: [0,1,2] }, r1: { leader: [0,1,2] }, r2: { leader: [0,1,2] } }, vars: { result: "[[3,6,9],[2,5,8],[1,4,7]]" } }
          ]
        }
      }
    ]
  },
  {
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
      }
    ]
  },
  systemDesignJavaClass
];
