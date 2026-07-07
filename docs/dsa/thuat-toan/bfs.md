# BFS (Breadth-First Search - Duyệt Theo Chiều Rộng)

> 💡 **Khái niệm**: BFS là thuật toán duyệt Cây (Tree) hoặc Đồ thị (Graph) mang tư tưởng: **"Lan tỏa từ từ, giải quyết hết những người thân cận nhất rồi mới tới người xa xôi"**.

*(Nội dung này hệ thống hóa kiến thức từ [Day 10: Graph + BFS](/dsa/tuan-2/day-10)).*

## 1. Khái niệm cốt lõi

**Analogy (Hình ảnh ẩn dụ):**
Ném một hòn đá xuống mặt hồ phẳng lặng. Các gợn sóng sẽ lan tỏa ra xung quanh theo từng vòng tròn đồng tâm. 
- Vòng 1: Những người bạn đang chơi cùng (Bạn cấp 1).
- Vòng 2: Bạn của bạn bè (Bạn cấp 2).
- Vòng 3: Bạn của bạn của bạn bè (Bạn cấp 3).

**Cấu trúc dữ liệu chống lưng:**
Khác với DFS dùng Stack (Vào sau ra trước), BFS được vận hành bằng **Queue (Hàng đợi - Vào trước ra trước)**. Hàng xóm nào được phát hiện trước sẽ được khám phá trước.

### Big O Analysis

| Thao tác | Chiều rộng (Cây) | Chiều rộng (Đồ thị) | Giải thích |
|----------|------------------|---------------------|------------|
| Thời gian| **O(N)** | **O(V + E)** | Phải thăm tất cả Đỉnh (V) và Cạnh (E). |
| Không gian| **O(W)** | **O(V)** | W là bề rộng lớn nhất của cây. Với đồ thị, tệ nhất O(V) để lưu Queue. |

---

## 2. Ứng dụng trong ConnectMe & System

- **Đường đi ngắn nhất (Shortest Path):** Nếu các con đường dài bằng nhau (Đồ thị không trọng số - Unweighted Graph), BFS ĐẢM BẢO sẽ tìm ra đường đi ngắn nhất. (Ví dụ: Từ User A tới User B cách nhau mấy vòng bạn bè?).
- **Web Crawler (Google Bot):** Bot của Google tải trang chủ của bạn (Level 0). Sau đó tìm tất cả các links trên trang chủ, cho vào Queue (Level 1). Sau đó nó lần lượt vào các links Level 1 đó tải tiếp để crawl... Quá trình này chính là BFS.
- **Broadcasting (Phát sóng mạng):** Giao thức truyền tin trên mạng LAN nội bộ.
- **Thuật toán Garbage Collection:** JVM hoặc V8 Engine của JS dùng BFS bắt đầu từ Root object để tìm những Object nào còn đang được trỏ tới. Object nào BFS không lan tới được = Rác (Cần dọn dẹp).

---

## 3. Code Implementation

Tương tự DFS, làm việc với Graph luôn cần `visited` (đã thăm). Và quan trọng, để BFS có thể "đếm số vòng", ta thường lưu kèm giá trị `level` (hoặc độ sâu) vào trong Queue.

::: code-group

```javascript [JavaScript (BFS Đồ Thị)]
class Graph {
  constructor() {
    this.adjList = new Map();
  }
  
  // Khởi tạo đồ thị...

  // --- BFS TÌM ĐƯỜNG ĐI NGẮN NHẤT ---
  bfsShortestPath(startNode, targetNode) {
    if (startNode === targetNode) return 0;

    // Queue lưu trữ object chứa node và quãng đường (level)
    const queue = [{ node: startNode, distance: 0 }];
    const visited = new Set([startNode]);

    while (queue.length > 0) {
      // ⚠️ Đáng lẽ phải dùng Queue Class xịn để shift() tốn O(1)
      // Ở đây dùng mảng tạm cho dễ hiểu, nhưng mảng shift() tốn O(N)
      const current = queue.shift(); 
      
      // Khám phá hàng xóm
      const neighbors = this.adjList.get(current.node) || [];
      
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          if (neighbor === targetNode) {
            // Tìm thấy đích! BFS đảm bảo đây là đường ngắn nhất.
            return current.distance + 1;
          }
          
          visited.add(neighbor);
          queue.push({ node: neighbor, distance: current.distance + 1 });
        }
      }
    }
    
    return -1; // Không tìm thấy đường đi
  }
}
```

```python [Python (BFS Cây - Tree Level Order Traversal)]
from collections import deque

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

# In ra các giá trị của cây theo từng Tầng (Level Order)
def bfs_tree(root):
    if not root: return []
    
    result = []
    queue = deque([root]) # Dùng deque để popleft() tốn O(1)
    
    while queue:
        level_size = len(queue)
        current_level = []
        
        # Xử lý toàn bộ các node trong tầng hiện tại
        for _ in range(level_size):
            node = queue.popleft()
            current_level.append(node.val)
            
            if node.left: queue.append(node.left)
            if node.right: queue.append(node.right)
            
        result.append(current_level)
        
    return result

# Tree:
#      1
#    /   \
#   2     3
#  / \     \
# 4   5     6
# Output BFS: [[1], [2, 3], [4, 5, 6]]
```
:::

## 4. Bảng So Sánh Chiến Lược: DFS vs BFS

| Tiêu chí | DFS | BFS |
|----------|-----|-----|
| Tư tưởng | Đi sâu nhất có thể | Trải rộng nhất có thể |
| Cấu trúc dữ liệu | Stack / Recursion | Queue |
| Ứng dụng phổ biến | Tìm tất cả cách đi, Phân cụm | Tìm đường ngắn nhất, Crawler |
| Không gian bộ nhớ| Tốn ít RAM (Bằng chiều sâu - H) | Tốn nhiều RAM (Lưu bề ngang) |
| Tìm cái nằm dưới sâu| Nhanh hơn | Rất chậm |
| Tìm cái nằm gần gốc| Chậm hơn | Nhanh hơn |
