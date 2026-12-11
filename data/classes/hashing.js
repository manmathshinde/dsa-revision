export const hashingClass = {
    id: "hashing",
    title: "Class 5 - Hashing",
    questions: [
      {
        id: "hashing-for-pair-1",
        title: "Pair Sum in Distinct Array (Hashing for Pair - 1)",
        topic: "Hashing",
        difficulty: "Easy",
        source: "https://www.geeksforgeeks.org/problems/hashing-for-pair-1--110939/1",
        problem: `Given a sorted array of distinct positive integers arr[] and an integer sum, determine if there exists a pair (i, j) such that arr[i] + arr[j] == sum and i != j.`,
        intuition: `Real-life analogy:
For each number, you know what partner it needs (sum - number). Keep a memory of numbers you've already seen; if the partner is already in memory, you've found the pair.

How it works (one loop, hash set):
1. For each x in arr, compute need = sum - x.
2. If need is already in the set, return true.
3. Otherwise add x to the set.
Because the array is distinct, checking before inserting avoids using the same element twice.`,
        examples: [
          { input: `arr = [1, 4, 6, 8, 10], sum = 14`, output: `true`, explanation: `4 + 10 = 14.` },
          { input: `arr = [1, 2, 3, 4, 5], sum = 10`, output: `false`, explanation: `No two distinct elements sum to 10.` }
        ],
        solution: `class Solution {
    public boolean sumExists(int[] arr, int sum) {
        HashSet<Integer> seen = new HashSet<>();

        for (int x : arr) {
            int need = sum - x; // partner value required
            if (seen.contains(need)) {
                return true; // found a pair
            }
            seen.add(x); // remember current value
        }

        return false; // no pair found
    }
}

/*
Example walkthrough:
arr = [1,4,6,8,10], sum = 14

x=1,  need=13, seen={}          -> add 1
x=4,  need=10, seen={1}         -> add 4
x=6,  need=8,  seen={1,4}       -> add 6
x=8,  need=6,  seen={1,4,6}     -> found! return true

Output: true
*/`,
        notes: `Time: O(n), Space: O(n). Works in one loop using a HashSet.`,
        animation: {
          description: "Scan once: look for (sum-x) in set, then insert x.",
          rows: [{ label: "arr", values: [1, 4, 6, 8, 10] }],
          steps: [
            { text: "x=1, need=13. Not in set. Add 1.", highlights: { arr: { current: [0] } }, rowValues: { arr: [1,4,6,8,10] }, vars: { x:1, need:13, seen:"{1}", found:false } },
            { text: "x=4, need=10. Not in set. Add 4.", highlights: { arr: { current: [1] } }, rowValues: { arr: [1,4,6,8,10] }, vars: { x:4, need:10, seen:"{1,4}", found:false } },
            { text: "x=6, need=8. Not in set. Add 6.", highlights: { arr: { current: [2] } }, rowValues: { arr: [1,4,6,8,10] }, vars: { x:6, need:8, seen:"{1,4,6}", found:false } },
            { text: "x=8, need=6. 6 is in set -> pair (6,8).", highlights: { arr: { current: [3], leader: [2,3] } }, rowValues: { arr: [1,4,6,8,10] }, vars: { x:8, need:6, pair:"6+8=14", result:"true" } }
          ]
        }
      },
      {
        id: "hashing-for-pair-2",
        title: "Two Sum - Pair with Given Sum (Hashing for Pair - 2)",
        topic: "Hashing",
        difficulty: "Easy",
        source: "https://www.geeksforgeeks.org/problems/key-pair5616/1",
        problem: `Given an array arr[] of positive integers and an integer target, determine if there exists a pair whose sum equals target.`,
        intuition: `Same one-loop hashing idea:
For each number x, the partner is target-x. If the partner was seen before, answer is true; else remember x. This works even when the array is not sorted.`,
        examples: [
          { input: `arr = [1, 4, 45, 6, 10, 8], target = 16`, output: `true`, explanation: `6 + 10 = 16.` },
          { input: `arr = [1, 2, 4, 3, 6], target = 10`, output: `false` }
        ],
        solution: `class Solution {
    boolean twoSum(int arr[], int target) {
        HashSet<Integer> seen = new HashSet<>();

        for (int x : arr) {
            int need = target - x;
            if (seen.contains(need)) {
                return true;
            }
            seen.add(x);
        }

        return false;
    }
}

/*
Example walkthrough:
arr = [1,4,45,6,10,8], target = 16

x=1  need=15  seen={}
x=4  need=12  seen={1}
x=45 need=-29 seen={1,4}
x=6  need=10  seen={1,4,45}
x=10 need=6   found in seen -> true
*/`,
        notes: `Time: O(n), Space: O(n). One-pass hash set; canonical redirected URL used.`,
        animation: {
          description: "One pass: check partner, then store current.",
          rows: [{ label: "arr", values: [1, 4, 45, 6, 10, 8] }],
          steps: [
            { text: "x=1, need=15. Add 1.", highlights: { arr: { current: [0] } }, rowValues: { arr: [1,4,45,6,10,8] }, vars: { need:15, seen:"{1}" } },
            { text: "x=4, need=12. Add 4.", highlights: { arr: { current: [1] } }, rowValues: { arr: [1,4,45,6,10,8] }, vars: { need:12, seen:"{1,4}" } },
            { text: "x=45, need=-29. Add 45.", highlights: { arr: { current: [2] } }, rowValues: { arr: [1,4,45,6,10,8] }, vars: { need:-29, seen:"{1,4,45}" } },
            { text: "x=6, need=10. Add 6.", highlights: { arr: { current: [3] } }, rowValues: { arr: [1,4,45,6,10,8] }, vars: { need:10, seen:"{1,4,45,6}" } },
            { text: "x=10, need=6. Found -> true.", highlights: { arr: { current: [4], leader: [3,4] } }, rowValues: { arr: [1,4,45,6,10,8] }, vars: { need:6, result:"true" } }
          ]
        }
      },
      {
        id: "count-pairs-with-given-sum",
        title: "Count Pairs with Sum",
        topic: "Hashing",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/count-pairs-with-given-sum--150253/1",
        problem: `Given an array arr[] and an integer target, count the number of pairs (i, j) such that i < j and arr[i] + arr[j] == target.`,
        intuition: `Real-life analogy:
For each new number, ask: how many numbers I've already seen can complete the target with it?

How it works:
1. Keep a HashMap from value -> frequency seen so far.
2. For current x, need = target-x. Add freq[need] to answer (each occurrence forms a valid pair with x).
3. Then increment freq[x].
Counting before inserting ensures i < j.`,
        examples: [
          { input: `arr = [1, 5, 7, -1, 5], target = 6`, output: `3`, explanation: `Pairs with sum 6: (1,5), (7,-1), (1,5).` },
          { input: `arr = [1, 1, 1, 1], target = 2`, output: `6` }
        ],
        solution: `class Solution {
    int countPairs(int arr[], int target) {
        HashMap<Integer, Integer> freq = new HashMap<>();
        int count = 0;

        for (int x : arr) {
            int need = target - x;
            // All previous occurrences of need form pairs with x.
            count += freq.getOrDefault(need, 0);

            // Record current value for future elements.
            freq.put(x, freq.getOrDefault(x, 0) + 1);
        }

        return count;
    }
}

/*
Example walkthrough:
arr = [1,5,7,-1,5], target = 6

x=1,  need=5  -> count+=0, freq{1:1}
x=5,  need=1  -> count+=1, freq{1:1,5:1}
x=7,  need=-1 -> count+=0, freq{1:1,5:1,7:1}
x=-1, need=7  -> count+=1, freq{..., -1:1}
x=5,  need=1  -> count+=1, freq{...,5:2}

Output: 3
*/`,
        notes: `Time: O(n), Space: O(n). HashMap frequency in one pass.`,
        animation: {
          description: "Add freq[need] to count, then record current value.",
          rows: [{ label: "arr", values: [1, 5, 7, -1, 5] }],
          steps: [
            { text: "x=1, need=5. No match. freq has {1:1}.", highlights: { arr: { current: [0] } }, rowValues: { arr: [1,5,7,-1,5] }, vars: { x:1, need:5, count:0 } },
            { text: "x=5, need=1. freq[1]=1 -> count becomes 1.", highlights: { arr: { current: [1], compare: [0] } }, rowValues: { arr: [1,5,7,-1,5] }, vars: { x:5, need:1, "count+":1, count:1 } },
            { text: "x=7, need=-1. No match. count stays 1.", highlights: { arr: { current: [2] } }, rowValues: { arr: [1,5,7,-1,5] }, vars: { x:7, need:-1, count:1 } },
            { text: "x=-1, need=7. freq[7]=1 -> count becomes 2.", highlights: { arr: { current: [3], compare: [2] } }, rowValues: { arr: [1,5,7,-1,5] }, vars: { x:-1, need:7, "count+":1, count:2 } },
            { text: "x=5, need=1. freq[1]=1 -> count becomes 3.", highlights: { arr: { current: [4], compare: [0] } }, rowValues: { arr: [1,5,7,-1,5] }, vars: { x:5, need:1, "count+":1, result:3 } }
          ]
        }
      },
      {
        id: "winner-of-an-election",
        title: "Election Winner",
        topic: "Hashing",
        difficulty: "Easy",
        source: "https://www.geeksforgeeks.org/problems/winner-of-an-election-where-votes-are-represented-as-candidate-names-1587115621/1",
        problem: `Given an array arr[] of candidate names (votes), return the name of the candidate with the maximum votes and the vote count. If there is a tie, return the lexicographically smaller name.`,
        intuition: `Real-life analogy:
Count votes on a tally sheet. For each vote, increase that candidate's count, then check if they are now the leader (or tie but alphabetically smaller).

How it works:
1. Use a HashMap name -> votes.
2. For each name, increment its count.
3. Update winner if count is higher, or equal but name is lexicographically smaller.`,
        examples: [
          { input: `arr = ["john","johnny","jackie","johnny","john","jackie","jamie","jamie","john","johnny","jamie","johnny","john"]`, output: `["john", 4]`, explanation: `john and johnny both have 4 votes, but john is lexicographically smaller.` },
          { input: `arr = ["andy","blake","clark"]`, output: `["andy", 1]` }
        ],
        solution: `import java.util.*;

class Solution {
    public ArrayList<String> winner(String[] arr) {
        HashMap<String, Integer> freq = new HashMap<>();
        String best = "";
        int bestCount = 0;

        for (String name : arr) {
            int count = freq.getOrDefault(name, 0) + 1;
            freq.put(name, count);

            // Higher votes wins; tie goes to lexicographically smaller name.
            if (count > bestCount || (count == bestCount && name.compareTo(best) < 0)) {
                best = name;
                bestCount = count;
            }
        }

        ArrayList<String> res = new ArrayList<>();
        res.add(best);
        res.add(String.valueOf(bestCount));
        return res;
    }
}

/*
Example walkthrough:
arr = ["john","johnny","jackie","johnny","john","jackie","jamie","jamie","john","johnny","jamie","johnny","john"]

counts end: john=4, johnny=4, jackie=2, jamie=3
max is 4, tie between john/johnny -> lexicographically smaller is "john"

Output: ["john","4"]
*/`,
        notes: `Time: O(n * k) for string comparisons (k = name length), Space: O(n).`,
        animation: {
          description: "Tally votes and keep current leader (max count, then lexicographic).",
          rows: [{ label: "votes", values: ["john", "johnny", "john", "johnny", "john", "johnny", "john"] }],
          steps: [
            { text: "john +1 -> john:1. Leader john(1).", highlights: { votes: { current: [0] } }, rowValues: { votes: ["john","johnny","john","johnny","john","johnny","john"] }, vars: { john:1, johnny:0, leader:"john(1)" } },
            { text: "johnny +1 -> johnny:1. Tie but 'john' < 'johnny', leader stays john.", highlights: { votes: { current: [1] } }, rowValues: { votes: ["john","johnny","john","johnny","john","johnny","john"] }, vars: { john:1, johnny:1, leader:"john(1)" } },
            { text: "john +1 -> john:2. Leader john(2).", highlights: { votes: { current: [2], leader: [0,2] } }, rowValues: { votes: ["john","johnny","john","johnny","john","johnny","john"] }, vars: { john:2, johnny:1, leader:"john(2)" } },
            { text: "johnny +1 -> johnny:2. Tie, leader stays john.", highlights: { votes: { current: [3] } }, rowValues: { votes: ["john","johnny","john","johnny","john","johnny","john"] }, vars: { john:2, johnny:2, leader:"john(2)" } },
            { text: "john +1 -> 3, johnny +1 -> 3 (tie), john +1 -> 4. Final leader john(4).", highlights: { votes: { leader: [0,2,4,6] } }, rowValues: { votes: ["john","johnny","john","johnny","john","johnny","john"] }, vars: { john:4, johnny:3, result:"[john,4]" } }
          ]
        }
      },
      {
        id: "subarray-with-0-sum",
        title: "Zero Sum Subarray",
        topic: "Hashing",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/subarray-with-0-sum-1587115621/1",
        problem: `Given an array arr[], determine if there exists a subarray (of size at least 1) with sum equal to 0.`,
        intuition: `Real-life analogy:
Track your running total as you walk. If you ever return to a total you've seen before, the steps in between canceled out to zero.

How it works (prefix sum + hash set):
1. Maintain running prefix sum.
2. If sum becomes 0, or sum was seen before, a zero-sum subarray exists.
3. Otherwise store sum in the set.`,
        examples: [
          { input: `arr = [4, 2, -3, 1, 6]`, output: `true`, explanation: `Subarray [2, -3, 1] has sum 0.` },
          { input: `arr = [4, 2, 0, 1, 6]`, output: `true`, explanation: `0 itself forms a zero-sum subarray.` },
          { input: `arr = [1, 2, 3]`, output: `false` }
        ],
        solution: `class Solution {
    public boolean subArrayExists(int arr[]) {
        HashSet<Integer> seen = new HashSet<>();
        int sum = 0;

        for (int x : arr) {
            sum += x;

            // sum==0 or seen before means some subarray sums to 0.
            if (sum == 0 || seen.contains(sum)) {
                return true;
            }

            seen.add(sum);
        }

        return false;
    }
}

/*
Example walkthrough:
arr = [4,2,-3,1,6]

x=4  sum=4  seen={4}
x=2  sum=6  seen={4,6}
x=-3 sum=3  seen={4,6,3}
x=1  sum=4  already seen -> subarray [2,-3,1] sums to 0

Output: true
*/`,
        notes: `Time: O(n), Space: O(n). Prefix-sum with HashSet.`,
        animation: {
          description: "If prefix sum repeats (or becomes 0), the middle subarray sums to 0.",
          rows: [{ label: "arr", values: [4, 2, -3, 1, 6] }],
          steps: [
            { text: "x=4, sum=4. New sum, store it.", highlights: { arr: { current: [0] } }, rowValues: { arr: [4,2,-3,1,6] }, vars: { x:4, sum:4, seen:"{4}" } },
            { text: "x=2, sum=6. New sum, store it.", highlights: { arr: { current: [1] } }, rowValues: { arr: [4,2,-3,1,6] }, vars: { x:2, sum:6, seen:"{4,6}" } },
            { text: "x=-3, sum=3. New sum, store it.", highlights: { arr: { current: [2] } }, rowValues: { arr: [4,2,-3,1,6] }, vars: { x:-3, sum:3, seen:"{4,6,3}" } },
            { text: "x=1, sum=4. Sum 4 seen before -> [2,-3,1] sums to 0.", highlights: { arr: { current: [3], leader: [1,2,3] } }, rowValues: { arr: [4,2,-3,1,6] }, vars: { x:1, sum:4, found:"repeat sum", result:"true" } }
          ]
        }
      },
      {
        id: "zero-sum-subarrays",
        title: "Zero Sum Subarrays",
        topic: "Hashing",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/zero-sum-subarrays1825/1",
        problem: `Given an array arr[], count the number of subarrays with sum equal to 0.`,
        intuition: `Same prefix-sum idea, but count instead of boolean:
If the same prefix sum has appeared f times before, the current index forms f zero-sum subarrays (one ending here, starting after each previous occurrence).

Steps:
1. Map prefixSum -> frequency (start with 0 -> 1).
2. For each element add to sum; answer += freq[sum]; then freq[sum]++.`,
        examples: [
          { input: `arr = [0, 0, 5, 5, 0, 0]`, output: `6`, explanation: `Six subarrays have sum 0.` },
          { input: `arr = [6, -1, -3, 4, -2, 2, 4, 6, -12, -7]`, output: `4` }
        ],
        solution: `class Solution {
    public int findSubarray(int[] arr) {
        HashMap<Integer, Integer> freq = new HashMap<>();
        freq.put(0, 1); // prefix sum 0 seen once (empty prefix)

        int sum = 0;
        int count = 0;

        for (int x : arr) {
            sum += x;

            // Each previous occurrence of this sum forms a zero-sum subarray.
            count += freq.getOrDefault(sum, 0);

            freq.put(sum, freq.getOrDefault(sum, 0) + 1);
        }

        return count;
    }
}

/*
Example walkthrough:
arr = [0,0,5,5,0,0]

init freq{0:1}, sum=0, count=0
x=0  sum=0  count+=1 -> 1, freq{0:2}
x=0  sum=0  count+=2 -> 3, freq{0:3}
x=5  sum=5  count+=0 -> 3, freq{0:3,5:1}
x=5  sum=10 count+=0 -> 3, freq{...,10:1}
x=0  sum=10 count+=1 -> 4, freq{...,10:2}
x=0  sum=10 count+=2 -> 6, freq{...,10:3}

Output: 6
*/`,
        notes: `Time: O(n), Space: O(n). Prefix-sum frequency map.`,
        animation: {
          description: "Same prefix sum seen f times => f new zero-sum subarrays.",
          rows: [{ label: "arr", values: [0, 0, 5, 5, 0, 0] }],
          steps: [
            { text: "init: sum=0, freq{0:1}.", highlights: {}, rowValues: { arr: [0,0,5,5,0,0] }, vars: { sum:0, count:0, "freq[0]":1 } },
            { text: "x=0, sum=0. seen 1 time -> count=1.", highlights: { arr: { current: [0] } }, rowValues: { arr: [0,0,5,5,0,0] }, vars: { x:0, sum:0, "count+":1, count:1 } },
            { text: "x=0, sum=0. seen 2 times -> count=3.", highlights: { arr: { current: [1] } }, rowValues: { arr: [0,0,5,5,0,0] }, vars: { x:0, sum:0, "count+":2, count:3 } },
            { text: "x=5, sum=5. new sum, count still 3.", highlights: { arr: { current: [2] } }, rowValues: { arr: [0,0,5,5,0,0] }, vars: { x:5, sum:5, count:3 } },
            { text: "x=5, sum=10. new sum, count 3.", highlights: { arr: { current: [3] } }, rowValues: { arr: [0,0,5,5,0,0] }, vars: { x:5, sum:10, count:3 } },
            { text: "x=0 sum=10 (+1), x=0 sum=10 (+2). Total 6.", highlights: { arr: { current: [4,5], leader: [4,5] } }, rowValues: { arr: [0,0,5,5,0,0] }, vars: { sum:10, result:6 } }
          ]
        }
      },
      {
        id: "longest-subarray-with-sum-k",
        title: "Longest Subarray with Sum K",
        topic: "Hashing",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/longest-sub-array-with-sum-k0809/1",
        problem: `Given an array arr[] and an integer k, find the length of the longest subarray whose sum equals k. Return 0 if none exists.`,
        intuition: `Real-life analogy:
Track running total. To end a k-sum subarray at current index, the prefix before it must be (currentSum - k). If we remember the earliest index where each prefix sum appeared, we get the longest such subarray.

How it works:
1. prefixSum map stores first index where a sum was seen.
2. For each i, sum += arr[i]. If sum==k, answer is i+1.
3. If (sum-k) exists at index j, candidate length is i-j.
4. Store sum only if not seen before (keep earliest for longest length).`,
        examples: [
          { input: `arr = [10, 5, 2, 7, 1, -10], k = 15`, output: `6`, explanation: `The whole array sums to 15.` },
          { input: `arr = [-5, 8, -14, 2, 4, 12], k = -5`, output: `5` }
        ],
        solution: `class Solution {
    public int longestSubarray(int[] arr, int k) {
        HashMap<Integer, Integer> firstIndex = new HashMap<>();
        int sum = 0;
        int maxLen = 0;

        for (int i = 0; i < arr.length; i++) {
            sum += arr[i];

            // Whole prefix sums to k.
            if (sum == k) {
                maxLen = i + 1;
            }

            // If (sum-k) seen at j, subarray (j+1..i) sums to k.
            int need = sum - k;
            if (firstIndex.containsKey(need)) {
                maxLen = Math.max(maxLen, i - firstIndex.get(need));
            }

            // Keep earliest index for this sum.
            if (!firstIndex.containsKey(sum)) {
                firstIndex.put(sum, i);
            }
        }

        return maxLen;
    }
}

/*
Example walkthrough:
arr = [10,5,2,7,1,-10], k = 15

i=0 sum=10 need=-5  max=0  store 10->0
i=1 sum=15 ==k      max=2
i=2 sum=17 need=2   max=2  store 17->2
i=3 sum=24 need=9   max=2  store 24->3
i=4 sum=25 need=10  seen at 0 -> len 4, max=4
i=5 sum=15 ==k      max=6

Output: 6
*/`,
        notes: `Time: O(n), Space: O(n). Stores earliest index per prefix sum (works with negatives).`,
        animation: {
          description: "Use earliest index of (sum-k) to maximize subarray length.",
          rows: [{ label: "arr", values: [10, 5, 2, 7, 1, -10] }],
          steps: [
            { text: "i=0, sum=10. Store firstIndex[10]=0.", highlights: { arr: { current: [0] } }, rowValues: { arr: [10,5,2,7,1,-10] }, vars: { i:0, sum:10, maxLen:0 } },
            { text: "i=1, sum=15 == k. Whole prefix length 2.", highlights: { arr: { current: [1], leader: [0,1] } }, rowValues: { arr: [10,5,2,7,1,-10] }, vars: { i:1, sum:15, maxLen:2 } },
            { text: "i=2,3: sums 17,24. No (sum-k) match.", highlights: { arr: { current: [2,3] } }, rowValues: { arr: [10,5,2,7,1,-10] }, vars: { i:"2-3", sums:"17,24", maxLen:2 } },
            { text: "i=4, sum=25, need=10 seen at 0 -> length 4.", highlights: { arr: { current: [4], compare: [0] } }, rowValues: { arr: [10,5,2,7,1,-10] }, vars: { i:4, sum:25, need:10, maxLen:4 } },
            { text: "i=5, sum=15 == k -> length 6 (whole array).", highlights: { arr: { current: [5], leader: [0,1,2,3,4,5] } }, rowValues: { arr: [10,5,2,7,1,-10] }, vars: { i:5, sum:15, result:6 } }
          ]
        }
      }
    ],
    practiceQuestions: [
      {
        id: "common-code-hashing-for-pair",
        title: "Common one-loop code for Hashing for Pair 1 & 2 (HW)",
        topic: "Hashing",
        difficulty: "Easy",
        source: "https://www.geeksforgeeks.org/problems/hashing-for-pair-1--110939/1",
        problem: `Homework: Write a common code to solve both "Hashing for Pair - 1" (Pair Sum in Distinct Array) and "Hashing for Pair - 2" (Two Sum - Pair with Given Sum) using only one for loop.`,
        intuition: `Both problems ask the same thing: is there any pair with a given sum? The one-pass HashSet solution works for both (sorted/distinct or unsorted).

For each element x, check if (sum-x) was seen; if yes return true; else add x. One loop, no nested loop.`,
        examples: [
          { input: `arr = [1, 2, 3, 4, 5], sum = 10`, output: `false` },
          { input: `arr = [1, 4, 45, 6, 10, 8], target = 16`, output: `true` }
        ],
        solution: `class Solution {
    // Common one-loop solution for both Pair-1 and Pair-2.
    boolean twoSum(int arr[], int target) {
        HashSet<Integer> seen = new HashSet<>();

        for (int x : arr) {                 // single loop
            int need = target - x;
            if (seen.contains(need)) {
                return true;                 // pair found
            }
            seen.add(x);
        }

        return false;
    }
}

/*
Works for Pair-1 (sorted distinct): [1,4,6,8,10], sum=14 -> true (6+8)
Works for Pair-2 (unsorted):        [1,4,45,6,10,8], target=16 -> true (6+10)
*/`,
        notes: `Time: O(n), Space: O(n). Single for-loop HashSet solution covers both variants.`,
        animation: {
          description: "Single loop: check need, then add current.",
          rows: [{ label: "arr", values: [1, 4, 45, 6, 10, 8] }],
          steps: [
            { text: "x=1 need=15 not seen -> add 1.", highlights: { arr: { current: [0] } }, rowValues: { arr: [1,4,45,6,10,8] }, vars: { need:15, seen:"{1}" } },
            { text: "x=4 need=12, x=45 need=-29, x=6 need=10 -> add each.", highlights: { arr: { current: [1,2,3] } }, rowValues: { arr: [1,4,45,6,10,8] }, vars: { seen:"{1,4,45,6}" } },
            { text: "x=10 need=6 found in set -> return true.", highlights: { arr: { current: [4], leader: [3,4] } }, rowValues: { arr: [1,4,45,6,10,8] }, vars: { need:6, result:"true" } }
          ]
        }
      },
      {
        id: "two-arrays-permutation-check",
        title: "Two Arrays Permutation Check (Check Equal Arrays)",
        topic: "Hashing",
        difficulty: "Easy",
        source: "https://www.geeksforgeeks.org/problems/check-if-two-arrays-are-equal-or-not3847/1",
        problem: `Given two arrays a[] and b[] of equal size, check if they are permutations of each other (contain the same elements with the same frequencies).`,
        intuition: `Real-life analogy:
Two bags have the same contents if every item appears the same number of times in both.

How it works:
1. Count frequencies of elements in a using a HashMap.
2. For each element in b, decrease its count. If missing or goes negative, not equal.
3. If all matched, arrays are equal.`,
        examples: [
          { input: `a = [1,2,5,4,0], b = [2,4,5,0,1]`, output: `true` },
          { input: `a = [1,2,5], b = [2,4,15]`, output: `false` }
        ],
        solution: `class Solution {
    public boolean checkPermutation(int[] a, int[] b) {
        if (a.length != b.length) return false;

        HashMap<Integer, Integer> freq = new HashMap<>();
        for (int x : a) {
            freq.put(x, freq.getOrDefault(x, 0) + 1);
        }

        for (int x : b) {
            if (!freq.containsKey(x) || freq.get(x) == 0) {
                return false; // x missing or extra
            }
            freq.put(x, freq.get(x) - 1);
        }

        return true;
    }
}

/*
a=[1,2,5,4,0], b=[2,4,5,0,1]
freq after a: {1:1,2:1,5:1,4:1,0:1}
scan b: 2 ok,4 ok,5 ok,0 ok,1 ok -> all zero => true
*/`,
        notes: `Time: O(n), Space: O(n). Frequency map comparison.`,
        animation: {
          description: "Build freq from a, then decrement using b.",
          rows: [{ label: "a", values: [1,2,5,4,0] }, { label: "b", values: [2,4,5,0,1] }],
          steps: [
            { text: "Count a: {1:1,2:1,5:1,4:1,0:1}.", highlights: { a: { leader: [0,1,2,3,4] } }, rowValues: { a:[1,2,5,4,0], b:[2,4,5,0,1] }, vars: { freq:"{1:1,2:1,5:1,4:1,0:1}" } },
            { text: "Check b elements one by one: 2,4,5,0,1 all found.", highlights: { b: { current: [0,1,2,3,4] } }, rowValues: { a:[1,2,5,4,0], b:[2,4,5,0,1] }, vars: { step:"decrement matches" } },
            { text: "All counts matched -> arrays are permutations.", highlights: { a:{leader:[0,1,2,3,4]}, b:{leader:[0,1,2,3,4]} }, rowValues: { a:[1,2,5,4,0], b:[2,4,5,0,1] }, vars: { result:"true" } }
          ]
        }
      },
      {
        id: "count-non-repeated-elements",
        title: "Count Non-Repeated Elements",
        topic: "Hashing",
        difficulty: "Easy",
        source: "https://www.geeksforgeeks.org/problems/count-distinct-elements-1587115620/1",
        problem: `Given an array arr[], count elements that occur exactly once (non-repeated).`,
        intuition: `Count frequency of each value with a HashMap, then count how many have frequency 1.`,
        examples: [
          { input: `arr = [1, 2, 3, 2, 1, 4]`, output: `2`, explanation: `3 and 4 occur once.` },
          { input: `arr = [1, 1, 2, 2]`, output: `0` }
        ],
        solution: `class Solution {
    public int countNonRepeated(int arr[]) {
        HashMap<Integer, Integer> freq = new HashMap<>();
        for (int x : arr) {
            freq.put(x, freq.getOrDefault(x, 0) + 1);
        }

        int count = 0;
        for (int x : arr) {
            if (freq.get(x) == 1) count++;
        }
        return count;
    }
}

/*
arr = [1,2,3,2,1,4]
freq: {1:2,2:2,3:1,4:1}
non-repeated: 3,4 -> count 2
*/`,
        notes: `Time: O(n), Space: O(n).`,
        animation: {
          description: "Frequency map, then count values with freq == 1.",
          rows: [{ label: "arr", values: [1,2,3,2,1,4] }],
          steps: [
            { text: "Build freq: {1:2,2:2,3:1,4:1}.", highlights: { arr: { leader: [0,1,2,3,4,5] } }, rowValues: { arr: [1,2,3,2,1,4] }, vars: { freq:"{1:2,2:2,3:1,4:1}" } },
            { text: "Scan: 1(no),2(no),3(yes),2(no),1(no),4(yes).", highlights: { arr: { current: [2,5] } }, rowValues: { arr: [1,2,3,2,1,4] }, vars: { nonRepeated:"3,4" } },
            { text: "Count = 2.", highlights: { arr: { leader: [2,5] } }, rowValues: { arr: [1,2,3,2,1,4] }, vars: { result:2 } }
          ]
        }
      },
      {
        id: "subarrays-with-sum-k",
        title: "Subarrays with Sum K (Subarray with given sum)",
        topic: "Hashing",
        difficulty: "Medium",
        source: "https://www.geeksforgeeks.org/problems/subarrays-with-sum-k/1",
        problem: `Given an unsorted array arr[] of integers and an integer k, count the number of subarrays whose sum equals k.`,
        intuition: `Prefix-sum + frequency map:
Let sum be prefix sum at index i. A subarray ending at i has sum k if (sum-k) appeared as a prefix sum before. The number of times (sum-k) appeared is the number of such subarrays ending at i.

Steps:
1. freq map with {0:1}.
2. For each x: sum+=x; ans += freq[sum-k]; freq[sum]++.`,
        examples: [
          { input: `arr = [10, 2, -2, -20, 10], k = -10`, output: `3`, explanation: `Subarrays: [10,2,-2,-20], [2,-2,-20,10], [-20,10].` },
          { input: `arr = [9, 4, 20, 3, 10, 5], k = 33`, output: `2` }
        ],
        solution: `class Solution {
    public int cntSubarrays(int[] arr, int k) {
        HashMap<Integer, Integer> freq = new HashMap<>();
        freq.put(0, 1);

        int sum = 0;
        int count = 0;

        for (int x : arr) {
            sum += x;
            int need = sum - k; // prefix sum needed before this subarray
            count += freq.getOrDefault(need, 0);
            freq.put(sum, freq.getOrDefault(sum, 0) + 1);
        }

        return count;
    }
}

/*
arr = [10,2,-2,-20,10], k = -10

init {0:1}, sum=0, count=0
x=10  sum=10  need=20  -> 0
x=2   sum=12  need=22  -> 0
x=-2  sum=10  need=20  -> 0
x=-20 sum=-10 need=0   -> +1 (count=1)
x=10  sum=0   need=10  -> +2 (count=3)  (sum 10 seen at i=0 and i=2)

Output: 3
*/`,
        notes: `Time: O(n), Space: O(n). Prefix-sum frequency map (handles negatives). Canonical URL used.`,
        animation: {
          description: "count += freq[sum-k], then record freq[sum].",
          rows: [{ label: "arr", values: [10, 2, -2, -20, 10] }],
          steps: [
            { text: "init sum=0, freq{0:1}.", highlights: {}, rowValues: { arr: [10,2,-2,-20,10] }, vars: { sum:0, k:-10, count:0 } },
            { text: "10,2,-2 -> sums 10,12,10. No (sum-k) hits.", highlights: { arr: { current: [0,1,2] } }, rowValues: { arr: [10,2,-2,-20,10] }, vars: { sums:"10,12,10", count:0 } },
            { text: "x=-20, sum=-10, need=0. freq[0]=1 -> count=1.", highlights: { arr: { current: [3], leader: [0,1,2,3] } }, rowValues: { arr: [10,2,-2,-20,10] }, vars: { sum:-10, need:0, count:1 } },
            { text: "x=10, sum=0, need=10. freq[10]=2 -> count=3.", highlights: { arr: { current: [4], leader: [1,2,3,4] } }, rowValues: { arr: [10,2,-2,-20,10] }, vars: { sum:0, need:10, "count+":2, result:3 } }
          ]
        }
      }
    ]
  }
;
