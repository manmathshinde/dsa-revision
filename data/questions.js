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
        // Use StringBuilder as a stack to keep characters that are not removed.
        StringBuilder st = new StringBuilder();

        // Process each character one by one from left to right.
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i); // Current character.
            int n = st.length();    // Current stack size.

            // If stack top is same as current character, they form an adjacent duplicate pair.
            if (n > 0 && st.charAt(n - 1) == ch) {
                st.deleteCharAt(n - 1); // Pop: remove the pair.
            } else {
                st.append(ch); // Push: keep character for future checks.
            }
        }

        // If stack becomes empty, return "-1" as per problem statement.
        return st.length() == 0 ? "-1" : st.toString();
    }
}

/*
Example walkthrough:
Input: s = "aaabbaaccd"

Initial: st = ""

i=0, ch='a', st=""      -> no match, push 'a'      => st="a"
i=1, ch='a', top='a'    -> match, pop pair         => st=""
i=2, ch='a', st=""      -> no match, push 'a'      => st="a"
i=3, ch='b', top='a'    -> no match, push 'b'      => st="ab"
i=4, ch='b', top='b'    -> match, pop pair         => st="a"
i=5, ch='a', top='a'    -> match, pop pair         => st=""
i=6, ch='a', st=""      -> no match, push 'a'      => st="a"
i=7, ch='c', top='a'    -> no match, push 'c'      => st="ac"
i=8, ch='c', top='c'    -> match, pop pair         => st="a"
i=9, ch='d', top='a'    -> no match, push 'd'      => st="ad"

End of string, st is not empty.
Output: "ad"
*/`,
        notes: `Time: O(n), Space: O(n). Uses StringBuilder as a stack of characters. Replace with your own solution if needed.`,
        animation: {
          description: `Use stack: same char as top -> pop pair, else push. (example: abbac)`,
          rows: [
            {
              label: `in`,
              values: [`a`, `b`, `b`, `a`, `c`]
            }
          ],
          steps: [
            {
              text: `ch='a': stack empty, push 'a'.`,
              highlights: {
                in: {
                  current: [0]
                }
              },
              vars: {
                ch: `a`,
                action: `push`,
                stack: `[a]`
              }
            },
            {
              text: `ch='b': top 'a' != 'b', push 'b'.`,
              highlights: {
                in: {
                  current: [1]
                }
              },
              vars: {
                ch: `b`,
                action: `push`,
                stack: `[a,b]`
              }
            },
            {
              text: `ch='b': top 'b' == 'b', pop pair.`,
              highlights: {
                in: {
                  current: [2]
                }
              },
              vars: {
                ch: `b`,
                action: `pop pair`,
                stack: `[a]`
              }
            },
            {
              text: `ch='a': top 'a' == 'a', pop pair.`,
              highlights: {
                in: {
                  current: [3]
                }
              },
              vars: {
                ch: `a`,
                action: `pop pair`,
                stack: `[]`
              }
            },
            {
              text: `ch='c': stack empty, push 'c'. Result is 'c'.`,
              highlights: {
                in: {
                  current: [4]
                }
              },
              vars: {
                ch: `c`,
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
  }
];
