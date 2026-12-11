export const linkedListClass = {
  id: "linked-list",
  title: "Class 6 - Linked List",
  questions: [
    {
      id: "remove-duplicates-sorted-linked-list",
      title: "Remove Duplicates in Sorted Linked List",
      topic: "Linked List",
      difficulty: "Easy",
      source: "https://www.geeksforgeeks.org/problems/remove-duplicate-element-from-sorted-linked-list/1",
      problem: `Given the head of a sorted singly linked list, remove all duplicate nodes so each element appears only once. Return the head of the updated sorted list.`,
      intuition: `Sorted list means duplicates sit next to each other.
1. Set curr = head.
2. If curr.data == curr.next.data, skip the duplicate: curr.next = curr.next.next.
3. Else move curr forward.
4. Repeat until end.`,
      examples: [
        { input: `head = 2 -> 2 -> 4 -> 5`, output: `2 -> 4 -> 5`, explanation: `Duplicate 2 is removed once.` },
        { input: `head = 2 -> 2 -> 2 -> 2 -> 2`, output: `2`, explanation: `Only one 2 remains.` }
      ],
      solution: `/* Node of Linked List
class Node {
    int data;
    Node next;
    Node(int d) { data = d; next = null; }
} */
class Solution {
    Node removeDuplicates(Node head) {
        Node curr = head;

        while (curr != null && curr.next != null) {
            // Duplicate: skip next node.
            if (curr.data == curr.next.data) {
                curr.next = curr.next.next;
            } else {
                // Distinct: move forward.
                curr = curr.next;
            }
        }

        return head;
    }
}`,
      notes: `Time: O(n), Space: O(1).`,
      animation: {
        description: "Compare adjacent nodes in a sorted list; skip duplicates.",
        rows: [{ label: "list", values: [2, 2, 4, 5] }],
        steps: [
          {
            text: "curr=2, next=2 (same) -> skip duplicate node.",
            highlights: { list: { current: [0], compare: [1] } },
            vars: { curr: 2, next: 2, action: "skip duplicate" }
          },
          {
            text: "Now curr.next is 4 (different) -> move curr to 4.",
            highlights: { list: { current: [2], leader: [0] } },
            vars: { curr: 4, next: 5, action: "move forward" }
          },
          {
            text: "curr=4, next=5 (different) -> move curr to 5.",
            highlights: { list: { current: [3], leader: [0, 2] } },
            vars: { curr: 5, next: "null", action: "move forward" }
          },
          {
            text: "curr.next is null. Final list: 2 -> 4 -> 5.",
            highlights: { list: { leader: [0, 2, 3] } },
            vars: { result: "2->4->5" }
          }
        ]
      }
    }
  ],
  practiceQuestions: []
};
