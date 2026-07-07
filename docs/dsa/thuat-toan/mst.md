# Minimum Spanning Tree (Cây Khung Nhỏ Nhất)

> 💡 **Khái niệm**: Cho một Đồ thị có Trọng số (Vd: Bản đồ các thành phố và chi phí xây đường nối). **Minimum Spanning Tree (MST)** là cách chọn ra một tập hợp các Cạnh sao cho: TẤT CẢ các thành phố đều được nối với nhau, KHÔNG CÓ vòng lặp (tạo thành Cây), và TỔNG CHI PHÍ xây dựng là **Thấp Nhất**.

## 1. Khái niệm cốt lõi

**Analogy (Hình ảnh ẩn dụ):**
Bạn là Bộ trưởng Bộ Giao thông. Bạn có 5 hòn đảo. Có nhiều phương án xây cầu nối các đảo, nhưng ngân sách có hạn. Bạn cần tìm ra một thiết kế xây cầu sao cho:
1. Từ đảo nào cũng có thể đi đến mọi đảo khác (Connected).
2. Không xây thừa cầu (Không tạo thành vòng tròn/Cycle - Vì cầu thừa gây lãng phí).
3. Tổng số tiền xây các cây cầu này là ít nhất!

### 2 Thuật toán kinh điển giải quyết MST:
- **Kruskal's Algorithm:** Lấy các cạnh Rẻ Nhất gắn vào dần. Khuyên dùng vì cực kỳ dễ hiểu nếu bạn đã biết cấu trúc **Union-Find**.
- **Prim's Algorithm:** Bắt đầu từ 1 đỉnh, lan tỏa dần ra xung quanh giống Dijkstra. Khuyên dùng cho đồ thị dày đặc (Dense Graph).

---

## 2. Ứng dụng trong System Design

- **Network Routing:** Thiết kế mạng lưới cáp quang Internet ngầm dưới biển kết nối các châu lục sao cho tốn ít dây cáp nhất nhưng vẫn đảm bảo toàn cầu có mạng.
- **Circuit Design:** Thiết kế bảng mạch điện tử (PCB). Nối các linh kiện (chip, tụ) với nhau bằng ít dây đồng nhất để giảm độ trễ và tiết kiệm diện tích.
- **Clustering (AI/Machine Learning):** Phân cụm dữ liệu. Bằng cách xây dựng MST và chặt đứt đi $k$ cạnh đắt nhất, ta sẽ chia dữ liệu thành $k+1$ cụm độc lập (K-means clustering có nét tương đồng).

---

## 3. Thuật toán Kruskal (Dùng Union-Find)

Kruskal là một thuật toán tham lam (Greedy) tuyệt đẹp. 

**Logic hoạt động:**
1. Sắp xếp **TẤT CẢ CÁC CẠNH** từ Rẻ nhất đến Đắt nhất.
2. Lần lượt bốc từng cạnh rẻ nhất ra.
3. Dùng **Union-Find** kiểm tra xem 2 đỉnh của cạnh đó đã nối với nhau bằng đường khác chưa? 
   - Nếu Chưa (Khác cụm): Gắn cạnh này vào kết quả. Gộp cụm.
   - Nếu Đã nối (Cùng cụm): Bỏ qua cạnh này (Vì gắn vào sẽ tạo thành Vòng lặp).
4. Dừng khi số cạnh lấy được bằng `Số Đỉnh - 1` (Điều kiện của một cái Cây).

::: code-group

```javascript [JavaScript (Kruskal)]
// Import UnionFind từ bài học trước (Có các hàm find, union)
class UnionFind {
  constructor(size) {
    this.parent = Array.from({length: size}, (_, i) => i);
    this.rank = Array(size).fill(0);
  }
  find(x) {
    if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]);
    return this.parent[x];
  }
  union(x, y) {
    let rootX = this.find(x);
    let rootY = this.find(y);
    if (rootX === rootY) return false;
    if (this.rank[rootX] < this.rank[rootY]) this.parent[rootX] = rootY;
    else if (this.rank[rootX] > this.rank[rootY]) this.parent[rootY] = rootX;
    else {
      this.parent[rootY] = rootX;
      this.rank[rootX]++;
    }
    return true;
  }
}

function kruskalMST(verticesCount, edges) {
  const result = [];
  let totalCost = 0;
  
  // 1. Sắp xếp các cạnh từ Rẻ -> Đắt
  // Format cạnh: [from, to, weight]
  edges.sort((a, b) => a[2] - b[2]);
  
  const uf = new UnionFind(verticesCount);
  
  // 2. Lọc cạnh
  for (let edge of edges) {
    const [u, v, weight] = edge;
    
    // Nếu gộp u và v thành công (Tức là chúng chưa kết nối trước đó)
    if (uf.union(u, v)) {
      result.push(edge);
      totalCost += weight;
      
      // Đủ số cạnh cho một Cây (V - 1) thì dừng lại cho tối ưu
      if (result.length === verticesCount - 1) break;
    }
  }
  
  return { mstEdges: result, minCost: totalCost };
}

// === TEST ===
// Đồ thị có 4 đỉnh (0, 1, 2, 3)
const edges = [
  [0, 1, 10], // Đi từ 0 -> 1 tốn 10
  [0, 2, 6],
  [0, 3, 5],
  [1, 3, 15],
  [2, 3, 4]
];

console.log(kruskalMST(4, edges));
// Chọn các cạnh: [2, 3, 4], [0, 3, 5], [0, 1, 10]
// Min Cost = 19
```
:::

## 4. Tóm tắt nhanh: Dijkstra vs Kruskal
Rất dễ nhầm lẫn giữa Dijkstra và Kruskal/Prim.
- **Dijkstra:** Tìm đường đi rẻ nhất **TỪ ĐIỂM A ĐẾN ĐIỂM B**. (Bạn đang gọi Grab).
- **Kruskal (MST):** Tìm cách **TRẢI CÁP** nối TẤT CẢ các thành phố sao cho công ty bạn tốn ít tiền mua cáp nhất. Bạn không quan tâm đường đi từ A đến B có đi vòng hay không, bạn chỉ quan tâm là tụi nó có dây mạng để xài.
