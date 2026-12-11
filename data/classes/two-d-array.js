export const twoDArrayClass = {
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
  }
;
