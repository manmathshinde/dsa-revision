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
    },
    {
      id: "implement-a-linked-list",
      title: "Implement a Linked List",
      topic: "Linked List",
      difficulty: "Easy",
      source: "C:\\Users\\user\\Downloads\\SLL.java",
      problem: `Implement a singly linked list with basic operations: insert at beginning/end/position, delete at beginning/end/position, and traverse.`,
      intuition: `A singly linked list is a chain of nodes (data + next pointer).
1. Head points to first node; null means empty/end.
2. Insert at begin: new node points to head, head becomes new node.
3. Insert/delete at end or position: walk node-by-node to the required spot, then change next links.
4. Traverse from head and print until null (never move head).`,
      examples: [
        { input: `insertAtBegin 70,60,50,40,30,20,10; traverse`, output: `70 60 50 40 30 20 10`, explanation: `Each begin-insert puts value at front.` },
        { input: `then insertAtEnd(100); insertAtPos(2000,6); deleteAtPos(5)`, output: `list updates by pointer changes`, explanation: `Operations move to target position and relink nodes.` }
      ],
      solution: `class Node {
    int data;
    Node next;

    Node(int x) {
        data = x;
        next = null;
    }
}

class SinglyLL {
    Node head;

    SinglyLL() {
        head = null;
    }

    void insertAtBegin(int x) {
        Node temp = new Node(x);
        temp.next = head;
        head = temp;
    }

    void traverse() {
        Node temp = head; // never move head while traversing
        while (temp != null) {
            System.out.print(temp.data + " ");
            temp = temp.next;
        }
        System.out.println();
    }

    void insertAtEnd(int x) {
        if (head == null) {
            insertAtBegin(x);
            return;
        }

        Node temp = new Node(x);
        Node t1 = head;
        while (t1.next != null) {
            t1 = t1.next;
        }
        t1.next = temp;
    }

    void insertAtPos(int x, int pos) {
        if (pos == 1) {
            insertAtBegin(x);
            return;
        }
        if (pos < 1) {
            System.out.println("Invalid position to insert new node");
            return;
        }

        Node temp = new Node(x);
        Node t1 = head;
        for (int i = 1; i <= pos - 2; i++) {
            if (t1 == null) break;
            t1 = t1.next;
        }

        if (t1 == null) {
            System.out.println("Invalid position to insert");
            return;
        }
        temp.next = t1.next;
        t1.next = temp;
    }

    void deleteAtBegin() {
        if (head == null) return;
        head = head.next;
    }

    void deleteAtEnd() {
        if (head == null) return;
        if (head.next == null) {
            deleteAtBegin();
            return;
        }

        Node temp = head;
        while (temp.next.next != null) {
            temp = temp.next;
        }
        temp.next = null;
    }

    void deleteAtPos(int pos) {
        if (pos == 1) {
            deleteAtBegin();
            return;
        }
        if (pos < 1) {
            System.out.println("Invalid position for delete");
            return;
        }

        Node temp = head;
        for (int i = 1; i <= pos - 2; i++) {
            if (temp.next == null) break;
            temp = temp.next;
        }

        if (temp.next == null) {
            System.out.println("Invalid position to delete");
            return;
        }

        temp.next = temp.next.next;
    }
}

public class SLL {
    public static void main(String[] args) {
        SinglyLL l1 = new SinglyLL();
        l1.insertAtBegin(10);
        l1.insertAtBegin(20);
        l1.insertAtBegin(30);
        l1.insertAtBegin(40);
        l1.insertAtBegin(50);
        l1.insertAtBegin(60);
        l1.insertAtBegin(70);
        l1.traverse();

        l1.insertAtEnd(100);
        l1.traverse();
        l1.insertAtPos(2000, 6);
        l1.traverse();
        l1.deleteAtPos(5);
        l1.traverse();
    }
}`,
      notes: `insert/delete at begin O(1); end/position/search-style traversal O(n); space O(1) extra per operation.`,
      animation: {
        description: "insertAtBegin shifts head; delete relinks around a node.",
        rows: [{ label: "list", values: [20, 10, 30, null] }],
        steps: [
          {
            text: "Start: head -> 10.",
            highlights: { list: { leader: [1] } },
            rowValues: { list: [10, null, null, null] },
            vars: { head: 10, op: "initial" }
          },
          {
            text: "insertAtBegin(20): new node points to 10, head becomes 20.",
            highlights: { list: { current: [0], leader: [1] } },
            rowValues: { list: [20, 10, null, null] },
            vars: { head: 20, op: "insertAtBegin(20)" }
          },
          {
            text: "insertAtEnd(30): traverse to last node and link 10 -> 30.",
            highlights: { list: { current: [2], leader: [0, 1] } },
            rowValues: { list: [20, 10, 30, null] },
            vars: { head: 20, op: "insertAtEnd(30)" }
          },
          {
            text: "deleteAtPos(2): relink 20 -> 30 (node 10 removed).",
            highlights: { list: { compare: [1], leader: [0, 2] } },
            rowValues: { list: [20, 30, null, null] },
            vars: { head: 20, op: "deleteAtPos(2)", result: "20->30" }
          }
        ]
      }
    }
  ],
  practiceQuestions: []
};
