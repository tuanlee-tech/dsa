# Dijkstra (Đường Đi Ngắn Nhất)

> 💡 **Khái niệm**: Thuật toán Dijkstra (Đọc là /'daɪkstrə/) là thuật toán vĩ đại nhất để giải bài toán **Tìm đường đi ngắn nhất từ 1 đỉnh đến tất cả các đỉnh còn lại** trong một Đồ thị có Trọng số (Weighted Graph).

*(Nội dung này mở rộng từ [Day 25: Load Balancer & Shortest Path](/dsa/tuan-4/day-25)).*

## 1. Khái niệm cốt lõi

**Bài toán:** BFS có thể tìm đường ngắn nhất, nhưng nó chỉ đúng nếu "mọi con đường dài bằng nhau". Trong thực tế, từ A sang B dài 10km, từ A sang C dài 5km. BFS bị mù trọng số. Ta cần Dijkstra.

**Analogy (Hình ảnh ẩn dụ):**
Bạn đang ở Thành phố A. Bạn gửi 1 bầy robot trinh sát (Min Heap / Priority Queue) đi khảo sát các con đường. Robot nào báo tin "Đã tìm thấy đường rẻ nhất" sẽ được ưu tiên duyệt trước. 
Dijkstra có một tư tưởng tham lam (Greedy): **"Đường đi hiện tại qua trung gian mà RẺ HƠN đường đi cũ, thì cập nhật lại kỉ lục!"**

### Luật bất thành văn:
Dijkstra **KHÔNG THỂ CHẠY** nếu đồ thị có **Trọng số Âm** (Negative Edge). (Vd: Đi qua đường này được tặng tiền). Lý do là thuật toán Greedy sẽ bị kẹt trong vòng lặp đi lại con đường đó mãi mãi để ăn tiền. (Nếu có số âm, phải dùng thuật toán *Bellman-Ford*).

### Big O Analysis

| Thao tác | Độ phức tạp (Với Min Heap) | Giải thích |
|----------|----------------------------|------------|
| Thời gian| **O(E * log V)** | E là số Cạnh, V là số Đỉnh. Lấy/Thêm vào Min Heap tốn log(V). |
| Không gian| **O(V + E)** | Đồ thị + Min Heap + Mảng Khoảng Cách. |

---

## 2. Ứng dụng trong ConnectMe & System

- **Bản đồ số (Google Maps, Grab):** Tìm đường ngắn nhất từ nhà bạn đến sân bay, cân nhắc cả thời gian kẹt xe (Trọng số lớn).
- **Mạng Viễn Thông (OSPF Router):** Các router mạng dùng biến thể của Dijkstra để tính xem gửi gói tin (Packet) qua cáp quang nào thì Internet chạy nhanh nhất (Độ trễ Ping thấp nhất).
- **Hệ thống Hàng không:** Tìm đường bay rẻ nhất (Giá vé là Trọng số) qua các trạm trung chuyển.

---

## 3. Code Implementation

Đây là trái tim của Dijkstra: Mảng `distances` (lưu kỉ lục ngắn nhất) và `PriorityQueue` (Min Heap - Hàng đợi những đường đi rẻ nhất chưa được khám phá).

*(Vì JS không có sẵn MinHeap, ta dùng mảng và `sort()` ngây thơ O(N log N) cho dễ hiểu. Thực tế phải dùng MinHeap chuẩn).*

::: code-group

```javascript [JavaScript (Dijkstra Naive PriorityQueue)]
class NaivePriorityQueue {
  constructor() {
    this.values = [];
  }
  enqueue(val, priority) {
    this.values.push({ val, priority });
    this.sort();
  }
  dequeue() {
    return this.values.shift(); // Lấy thằng có priority thấp nhất
  }
  sort() {
    // Sắp xếp ưu tiên thằng Rẻ Nhất nằm đầu mảng (O(N log N))
    this.values.sort((a, b) => a.priority - b.priority);
  }
}

class WeightedGraph {
  constructor() {
    this.adjacencyList = {};
  }
  
  addVertex(vertex) {
    if (!this.adjacencyList[vertex]) this.adjacencyList[vertex] = [];
  }
  
  addEdge(v1, v2, weight) {
    this.adjacencyList[v1].push({ node: v2, weight });
    this.adjacencyList[v2].push({ node: v1, weight });
  }

  // THUẬT TOÁN DIJKSTRA TỪ START -> FINISH
  dijkstra(start, finish) {
    const pq = new NaivePriorityQueue();
    const distances = {}; // Bảng kỉ lục đường đi ngắn nhất hiện tại
    const previous = {}; // Dùng để truy ngược lại Lộ trình đường đi
    let path = []; // Kết quả cuối cùng

    // Khởi tạo trạng thái ban đầu
    for (let vertex in this.adjacencyList) {
      if (vertex === start) {
        distances[vertex] = 0;
        pq.enqueue(vertex, 0); // Đỉnh bắt đầu giá = 0
      } else {
        distances[vertex] = Infinity; // Mọi đỉnh khác tạm coi xa vô tận
        pq.enqueue(vertex, Infinity);
      }
      previous[vertex] = null;
    }

    // Bắt đầu duyệt
    while (pq.values.length > 0) {
      let smallest = pq.dequeue().val;

      // Đã tới đích, truy ngược lộ trình (Backtracking)
      if (smallest === finish) {
        while (previous[smallest]) {
          path.push(smallest);
          smallest = previous[smallest];
        }
        break;
      }

      if (smallest || distances[smallest] !== Infinity) {
        // Khám phá hàng xóm của đỉnh hiện tại
        for (let neighbor of this.adjacencyList[smallest]) {
          // Tính quãng đường: Từ Start -> Đỉnh hiện tại -> Hàng xóm
          let candidateDist = distances[smallest] + neighbor.weight;
          
          let nextNode = neighbor.node;
          // Nếu phát hiện đường đi này RẺ HƠN kỉ lục cũ trong mảng
          if (candidateDist < distances[nextNode]) {
            // Cập nhật kỉ lục mới!
            distances[nextNode] = candidateDist;
            // Lưu lại dấu vết đường đi
            previous[nextNode] = smallest;
            // Đẩy vào hàng đợi ưu tiên để lan tỏa tiếp
            pq.enqueue(nextNode, candidateDist);
          }
        }
      }
    }
    
    // Gắn thêm điểm start vào và đảo ngược mảng cho thuận mắt
    return path.concat(start).reverse();
  }
}

// ==== TEST DỮ LIỆU ====
const g = new WeightedGraph();
["A", "B", "C", "D", "E", "F"].forEach(v => g.addVertex(v));
g.addEdge("A", "B", 4);
g.addEdge("A", "C", 2);
g.addEdge("B", "E", 3);
g.addEdge("C", "D", 2);
g.addEdge("C", "F", 4);
g.addEdge("D", "E", 3);
g.addEdge("D", "F", 1);
g.addEdge("E", "F", 1);

console.log(g.dijkstra("A", "E")); // Kết quả lộ trình: ["A", "C", "D", "F", "E"]
```
:::

## 4. Tại sao vẫn cần A* (A-Star)?
Dijkstra hoàn hảo, nhưng nó có một nhược điểm: **Lan tỏa vòng tròn mù quáng**. 
Nếu bạn tìm đường từ TP.HCM ra Hà Nội (Đi về phía Bắc). Dijkstra sẽ lan tỏa sang phía Tây (Tây Ninh), phía Nam (Cà Mau), phía Đông (Vũng Tàu)... dù đi hướng đó càng lúc càng xa đích.
Đó là lý do chúng ta cần đến thuật toán có "Thị giác" thông minh hơn: **A* (A-Star)** ở chương tiếp theo.
