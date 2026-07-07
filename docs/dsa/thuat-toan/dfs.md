# DFS (Depth-First Search - Duyệt Theo Chiều Sâu)

> 💡 **Khái niệm**: DFS là thuật toán duyệt Cây (Tree) hoặc Đồ thị (Graph) mang tư tưởng: **"Đi thẳng một mạch, đâm đầu vào tường thì mới chịu lùi lại để thử đường khác"**.

*(Nội dung này hệ thống hóa kiến thức từ [Day 11: Graph + DFS](/dsa/tuan-2/day-11)).*

## 1. Khái niệm cốt lõi

**Analogy (Hình ảnh ẩn dụ):**
Tìm đường ra khỏi một Mê cung. Bạn cứ đi thẳng, đến ngã ba thì ưu tiên rẽ trái. Nếu rẽ trái đi mãi mà gặp ngõ cụt, bạn quay lùi lại (backtrack) ngay ngã ba đó và rẽ phải. Cứ thế cho đến khi ra khỏi mê cung.

**Cấu trúc dữ liệu chống lưng:**
DFS được vận hành bằng **Stack (Ngăn xếp)**. 
Trong thực tế code, chúng ta ít khi tạo Stack bằng tay, mà dùng **Đệ quy (Recursion)** để lợi dụng *Call Stack* của hệ điều hành.

### Big O Analysis

| Thao tác | Chiều sâu (Cây) | Chiều sâu (Đồ thị) | Giải thích |
|----------|-----------------|--------------------|------------|
| Thời gian| **O(N)** | **O(V + E)** | Phải thăm tất cả Đỉnh (V) và Cạnh (E). |
| Không gian| **O(H)** | **O(V)** | Bằng chiều cao của cây (H). Với đồ thị, tệ nhất là đường thẳng O(V). |

---

## 2. Ứng dụng trong ConnectMe & System

- **Tìm các thành phần liên thông (Connected Components):** Đếm xem MXH có bao nhiêu "ốc đảo" những nhóm người chơi riêng với nhau không kết nối với bên ngoài. (Phân cụm / Clustering).
- **Phân tích Cây thư mục máy tính:** Lệnh tính tổng dung lượng ổ C:\. Nó sẽ duyệt sâu vào từng thư mục con, sâu nhất có thể, tính dung lượng rồi cộng dồn ngược lên.
- **Game AI:** Thuật toán Minimax trong game Cờ Vua, Cờ Tướng bản chất là DFS duyệt trước các nước đi sâu xuống N bước để tìm nước đi có lợi nhất.
- **Topological Sort:** Một phiên bản tùy biến của DFS để giải quyết bài toán Lập lịch (Build CI/CD).

---

## 3. Code Implementation

Sự khác biệt lớn nhất giữa DFS trên Tree và Graph là: **Graph có Vòng lặp (Cycle)**. Nếu Graph có vòng lặp mà bạn không dùng bộ nhớ (`visited`) để đánh dấu những nơi đã đi qua, bạn sẽ bị kẹt trong mê cung mãi mãi (Stack Overflow).

::: code-group

```javascript [JavaScript (DFS Đồ Thị)]
class Graph {
  constructor() {
    this.adjList = new Map();
  }
  
  // Khởi tạo đồ thị (Xem bài Graph để biết cách addVertex, addEdge)
  
  // --- DFS ĐỆ QUY (Đẹp và Phổ biến nhất) ---
  dfsRecursive(startNode) {
    const visited = new Set(); // Cực kỳ quan trọng để chống vòng lặp
    const result = [];
    const adj = this.adjList;

    function dfs(node) {
      if (!node) return;
      
      visited.add(node);
      result.push(node);
      
      // Duyệt qua tất cả hàng xóm
      const neighbors = adj.get(node) || [];
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          dfs(neighbor); // Đi sâu xuống!
        }
      }
    }

    dfs(startNode);
    return result;
  }

  // --- DFS VÒNG LẶP (Dùng Stack thủ công - Chống tràn Call Stack) ---
  dfsIterative(startNode) {
    const stack = [startNode];
    const visited = new Set();
    const result = [];
    
    visited.add(startNode);

    while (stack.length > 0) {
      const current = stack.pop(); // Lấy từ đỉnh Stack
      result.push(current);
      
      const neighbors = this.adjList.get(current) || [];
      
      // Đẩy hàng xóm vào Stack (Thường đảo ngược thứ tự để giống Đệ quy)
      for (let i = neighbors.length - 1; i >= 0; i--) {
        const neighbor = neighbors[i];
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          stack.push(neighbor);
        }
      }
    }
    return result;
  }
}
```

```python [Python (DFS Đồ Thị)]
def dfs_recursive(graph, start, visited=None, result=None):
    if visited is None:
        visited = set()
    if result is None:
        result = []
        
    visited.add(start)
    result.append(start)
    
    for neighbor in graph[start]:
        if neighbor not in visited:
            dfs_recursive(graph, neighbor, visited, result)
            
    return result

# Đồ thị dạng Dictionary
graph = {
    'A': ['B', 'C'],
    'B': ['D', 'E'],
    'C': ['F'],
    'D': [], 'E': ['F'], 'F': []
}

print(dfs_recursive(graph, 'A')) # ['A', 'B', 'D', 'E', 'F', 'C']
```
:::

## 4. Kỹ thuật phỏng vấn: Backtracking (Quay lui)
DFS là linh hồn của kỹ thuật **Backtracking**.
Khi bài toán yêu cầu: "Tìm TẤT CẢ các cách...", "Liệt kê mọi hoán vị...", "Giải Sudoku"... bạn phải dùng DFS để đi đến tận cùng 1 kết quả, lưu lại, sau đó LÙI LẠI 1 BƯỚC (pop khỏi mảng tạm), và thử hướng đi khác. 
*Ví dụ: Sinh mọi chuỗi nhị phân độ dài N, Sinh hoán vị các số 1,2,3...*
