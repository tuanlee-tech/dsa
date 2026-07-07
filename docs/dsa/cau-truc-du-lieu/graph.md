# Graph (Đồ Thị)

> 💡 **Khái niệm**: Đồ thị là cấu trúc dữ liệu mạnh mẽ nhất dùng để biểu diễn các **mối quan hệ**. Nếu Tree là đồ thị có thứ bậc (Cha-Con), thì Graph là đồ thị mạng lưới, ai cũng có thể kết nối với ai.

*(Nội dung này hệ thống hóa lại kiến thức ứng dụng trong [Tuần 2 - Đồ thị và Mạng lưới](/dsa/tuan-2/day-10)).*

## 1. Khái niệm cốt lõi

**Analogy (Hình ảnh ẩn dụ):**
Bản đồ các thành phố. Mỗi thành phố là một Đỉnh (Node/Vertex). Các con đường nối giữa các thành phố là Cạnh (Edge). Một số đường là đường 2 chiều, một số là đường 1 chiều. Độ dài con đường là Trọng số (Weight).

### Phân loại Đồ thị:
- **Directed Graph (Có hướng):** Twitter/X (A follow B, chưa chắc B follow A).
- **Undirected Graph (Vô hướng):** Facebook (A kết bạn với B, thì B cũng là bạn của A).
- **Weighted Graph (Có trọng số):** Google Maps (Đường đi A đến B tốn 5km).
- **Unweighted Graph (Không trọng số):** Mạng xã hội (A và B cách nhau 1 "người").

### Cách lưu trữ Đồ thị (Representations):
Có 2 cách chính để code Đồ thị:
1. **Adjacency Matrix (Ma trận kề):** Dùng mảng 2 chiều (Mảng của mảng) `V x V`. 
   - *Ưu:* Check xem A và B có kết nối không cực nhanh O(1).
   - *Nhược:* Tốn RAM khủng khiếp `O(V^2)`. Rất lãng phí nếu đồ thị thưa (ít kết nối).
2. **Adjacency List (Danh sách kề):** Dùng Hash Map, Key là Node, Value là Danh sách các Node hàng xóm.
   - *Ưu:* Tiết kiệm RAM `O(V + E)`. Rất phù hợp với thực tế.
   - *Nhược:* Check A kết nối với B phải quét mảng `O(V)`.

---

## 2. Ứng dụng trong ConnectMe & System

Đồ thị ở khắp mọi nơi trong System Design:
- **Mạng xã hội (Social Graph):** Tìm kiếm bạn chung (Mutual friends), gợi ý kết bạn.
- **Routing:** Google Maps, Thuật toán định tuyến IP gói tin Internet, Tìm xe Grab/Uber gần nhất.
- **Dependency Graph:** Lập trình giải quyết phụ thuộc thư viện (NPM / Yarn), quản lý chu trình CI/CD. (Xem [Topological Sort](/dsa/tuan-4/day-26)).
- **Recommendation Engine (AI):** Kiến trúc hệ thống gợi ý hàng hóa của Amazon (Sản phẩm A thường được mua cùng Sản phẩm B).

---

## 3. Code Implementation

Cách cài đặt Đồ thị Vô hướng, Không trọng số bằng Danh sách kề (Adjacency List).

::: code-group

```javascript [JavaScript]
class Graph {
  constructor() {
    this.adjacencyList = new Map(); // Dùng Map thay vì Object để Key linh hoạt
  }

  // Thêm một đỉnh mới - O(1)
  addVertex(vertex) {
    if (!this.adjacencyList.has(vertex)) {
      this.adjacencyList.set(vertex, []);
    }
  }

  // Thêm một cạnh kết nối 2 đỉnh - O(1)
  addEdge(v1, v2) {
    if (this.adjacencyList.has(v1) && this.adjacencyList.has(v2)) {
      this.adjacencyList.get(v1).push(v2);
      this.adjacencyList.get(v2).push(v1); // Đồ thị vô hướng (2 chiều)
    }
  }

  // Xóa cạnh - O(E)
  removeEdge(v1, v2) {
    if (this.adjacencyList.has(v1) && this.adjacencyList.has(v2)) {
      this.adjacencyList.set(v1, this.adjacencyList.get(v1).filter(v => v !== v2));
      this.adjacencyList.set(v2, this.adjacencyList.get(v2).filter(v => v !== v1));
    }
  }

  // Xóa đỉnh (Phải xóa mọi cạnh trỏ đến đỉnh đó trước) - O(V + E)
  removeVertex(vertex) {
    const edges = this.adjacencyList.get(vertex);
    if (edges) {
      for (const adjacentVertex of edges) {
        this.removeEdge(vertex, adjacentVertex);
      }
      this.adjacencyList.delete(vertex);
    }
  }
}

const g = new Graph();
g.addVertex("Alice");
g.addVertex("Bob");
g.addVertex("Charlie");

g.addEdge("Alice", "Bob");
g.addEdge("Alice", "Charlie");

console.log(g.adjacencyList);
/*
Map(3) {
  'Alice' => [ 'Bob', 'Charlie' ],
  'Bob' => [ 'Alice' ],
  'Charlie' => [ 'Alice' ]
}
*/
```

```python [Python]
from collections import defaultdict

class Graph:
    def __init__(self):
        # Dùng defaultdict(list) tự động tạo list rỗng nếu key chưa có
        self.adj_list = defaultdict(list)
        
    def add_edge(self, v1, v2):
        self.adj_list[v1].append(v2)
        self.adj_list[v2].append(v1)

    def print_graph(self):
        for vertex in self.adj_list:
            print(f"{vertex}: {self.adj_list[vertex]}")

g = Graph()
g.add_edge("Alice", "Bob")
g.add_edge("Alice", "Charlie")
g.print_graph()
```
:::

## 4. Best Practices & Cạm Bẫy
- Đừng nhầm lẫn Graph với Tree. Tree có gốc (Root) và hướng đi 1 chiều từ trên xuống. Graph là một mớ hỗn độn (Spaghetti).
- Vì Graph có thể có **Chu trình (Cycles - Vòng lặp)** (A -> B -> C -> A), khi dùng thuật toán duyệt (DFS/BFS), bắt buộc phải dùng một mảng/tập hợp (Set) mang tên `visited` để nhớ xem Nút nào đã đi qua. Nếu không có `visited`, code của bạn sẽ chạy đệ quy vô hạn và nổ Call Stack!
