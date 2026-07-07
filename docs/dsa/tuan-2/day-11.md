# Day 11: Graph + DFS + Friend Suggestions

> 💡 **Pattern tuần này**: *"Scale không phải là chạy nhanh hơn — là chọn đúng cách tổ chức dữ liệu để không phải chạy lại từ đầu."*

## 🎬 Tình Huống ConnectMe

> *"Tính năng 'Những người bạn có thể biết' (Friend Suggestions) đang trống rỗng. PM muốn hệ thống tự động gợi ý kết bạn dựa trên các nhóm bạn chơi chung (Communities) và mạng lưới quan hệ. Cần một thuật toán đi sâu vào các ngóc ngách của mạng lưới để tìm ra những liên kết tiềm năng!"*

**Tuần này:** Scale | **Ngày:** 11/30 | **Độ khó:** Medium | **Thời gian:** 30 phút đọc + 45 phút thực hành

---

## 🧠 Phần 1: DSA — DFS (Depth-First Search)

### 1.1. Khái niệm cốt lõi

**DFS (Depth-First Search - Duyệt theo chiều sâu):**
Analogy: Đi vào mê cung. Bạn cứ đi thẳng một mạch cho đến khi đụng tường (ngõ cụt) thì mới lùi lại (backtrack) và thử ngã rẽ khác.

- BFS (Hôm qua): Duyệt từng vòng tròn đồng tâm. (Dùng Queue)
- DFS (Hôm nay): Đi sâu nhất có thể xuống một nhánh rồi mới lùi lại. (Dùng Stack hoặc Đệ quy - Recursion)

### 1.2. Big O Analysis

| Thao tác | Độ phức tạp | Giải thích |
|----------|-------------|------------|
| DFS Traversal | O(V + E) | Phải thăm tất cả đỉnh và cạnh |
| Space (Call Stack) | O(V) | Trong trường hợp đồ thị là một đường thẳng (worst case) |

**Khi nào dùng DFS?**
- ✅ Tìm chu trình (Cycle detection) trong đồ thị (VD: Check deadlock)
- ✅ Tìm các thành phần liên thông (Connected Components) - Ví dụ: Gom nhóm các user chơi chung
- ✅ Pathfinding trong mê cung (Maze solving)
- ✅ Phân tích cấu trúc phân cấp sâu (Deep parsing)

### 1.3. Code Implementation

::: code-group

```javascript [JavaScript]
class Graph {
  constructor() {
    this.adjList = new Map();
  }

  addVertex(v) {
    if (!this.adjList.has(v)) this.adjList.set(v, []);
  }

  addEdge(v, w) {
    this.adjList.get(v).push(w);
    this.adjList.get(w).push(v); // Undirected
  }

  // DFS Đệ quy (Recursion)
  dfsRecursive(start) {
    const result = [];
    const visited = new Set();
    const adj = this.adjList;

    function dfs(vertex) {
      if (!vertex) return;
      visited.add(vertex);
      result.push(vertex);

      adj.get(vertex).forEach(neighbor => {
        if (!visited.has(neighbor)) {
          dfs(neighbor);
        }
      });
    }

    dfs(start);
    return result;
  }

  // Tìm các nhóm người dùng không có liên kết với nhau (Connected Components)
  findCommunities() {
    const visited = new Set();
    const communities = [];
    const adj = this.adjList;

    for (const [vertex] of adj) {
      if (!visited.has(vertex)) {
        const community = [];
        
        // Inline DFS
        function explore(v) {
          visited.add(v);
          community.push(v);
          adj.get(v).forEach(neighbor => {
            if (!visited.has(neighbor)) explore(neighbor);
          });
        }
        
        explore(vertex);
        communities.push(community);
      }
    }
    return communities;
  }
}

// === Test ===
const g = new Graph();
["A", "B", "C", "D", "E", "F"].forEach(v => g.addVertex(v));
// Group 1
g.addEdge("A", "B");
g.addEdge("B", "C");
// Group 2
g.addEdge("D", "E");
g.addEdge("E", "F");

console.log(g.dfsRecursive("A")); // ["A", "B", "C"]
console.log(g.findCommunities()); // [["A", "B", "C"], ["D", "E", "F"]]
```

```python [Python]
from collections import defaultdict

class Graph:
    def __init__(self):
        self.adj_list = defaultdict(list)
        
    def add_edge(self, u, v):
        self.adj_list[u].append(v)
        self.adj_list[v].append(u)
        
    def dfs(self, start):
        visited = set()
        result = []
        
        def explore(node):
            visited.add(node)
            result.append(node)
            for neighbor in self.adj_list[node]:
                if neighbor not in visited:
                    explore(neighbor)
                    
        explore(start)
        return result

    def get_connected_components(self, all_nodes):
        visited = set()
        components = []
        
        for node in all_nodes:
            if node not in visited:
                comp = self.dfs(node)
                visited.update(comp)
                components.append(comp)
                
        return components

g = Graph()
g.add_edge(1, 2)
g.add_edge(2, 3)
g.add_edge(4, 5)

print(g.get_connected_components([1,2,3,4,5])) # [[1, 2, 3], [4, 5]]
```

:::

---

## 🏗️ Phần 2: System Design — Recommendation Engine

Tính năng "Friend Suggestions" (Bạn có thể biết) thường kết hợp nhiều thuật toán:
1. **BFS (Độ sâu 2-3):** Tìm những người là bạn của bạn bè (Mutual Friends).
2. **DFS (Connected Components):** Phát hiện các nhóm/cộng đồng (Ví dụ: Nhóm cựu học sinh, nhóm đồng nghiệp). Nếu User A tham gia 90% vào một Component, hệ thống sẽ gợi ý 10% người còn lại cho A.
3. **ML (Machine Learning):** Đánh trọng số (Weight) dựa trên location, sở thích, trường học.

### Batch Processing vs Real-time

Graph query diện rộng rất tốn CPU. Hệ thống thường không tính toán Suggestion theo Real-time mỗi khi user load page.
- Chạy **Cron Job** hoặc **Spark (MapReduce)** vào ban đêm để phân tích đồ thị và sinh ra danh sách gợi ý.
- Lưu danh sách gợi ý vào Cache (Redis hoặc MongoDB) để Serve nhanh chóng vào ban ngày.

---

## 🧪 Phần 4: Thử Thách

::: tip 🎯 Bài tập 1: Number of Islands (LeetCode #200 - Medium)
Cho ma trận 2D chứa '1' (đất) và '0' (nước). Đếm số lượng hòn đảo (Connected components). Dùng DFS!
:::

::: warning 🎯 Bài tập 2: Clone Graph (LeetCode #133 - Medium)
Cho một reference của một node trong đồ thị vô hướng. Trả về bản sao chép sâu (Deep copy) của toàn bộ đồ thị.
:::

---
## 📋 Checklist Tự Đánh Giá
- [ ] Phân biệt được khi nào dùng BFS, khi nào dùng DFS
- [ ] Cài đặt được DFS bằng Đệ quy (Recursion)
- [ ] Hiểu khái niệm Connected Components trong đồ thị mạng xã hội
- [ ] Hiểu lý do Recommendation Engine thường chạy Batch ban đêm

**Ngày tiếp theo:** [Day 12: Queue + Pub/Sub + Real-time Chat →](/dsa/tuan-2/day-12)
