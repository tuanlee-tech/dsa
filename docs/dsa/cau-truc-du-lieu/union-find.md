# Disjoint Set (Union-Find)

> 💡 **Khái niệm**: Disjoint Set (còn gọi là Union-Find) là một cấu trúc dữ liệu cực kỳ độc đáo và đặc thù. Nó chuyên dùng để giải quyết **DUY NHẤT MỘT BÀI TOÁN**: Phân nhóm các phần tử và tìm xem 2 phần tử có nằm trong cùng một nhóm (cùng cụm) hay không.

## 1. Khái niệm cốt lõi

**Analogy (Hình ảnh ẩn dụ):**
Tưởng tượng có 100 học sinh (chưa quen nhau).
- Cô giáo bảo: "A và B kết bạn nhé" (Phép toán **Union**).
- Cô bảo tiếp: "C và D kết bạn nhé".
- "B và C kết bạn nhé". 
Nhờ vậy A, B, C, D tạo thành một nhóm bạn.
- Thầy giáo hỏi: "Em A và em D có chơi chung với nhau không?" (Phép toán **Find**).
Thay vì phải dò hỏi từ A sang B, B sang C, C sang D (như thuật toán DFS/BFS), Union-Find cử ra 1 bạn làm Đại diện (Trưởng nhóm). Chỉ cần so sánh xem A và D có cùng Trưởng nhóm không, ta biết ngay họ chơi chung nhóm!

### Hai phép toán cốt lõi:
1. **Find(x):** Tìm "Trưởng nhóm" của cụm chứa phần tử x.
2. **Union(x, y):** Gộp cụm chứa x và cụm chứa y thành 1 cụm (Bằng cách cho Trưởng nhóm bên này làm lính của Trưởng nhóm bên kia).

### Kỹ thuật Tối ưu (Cực kỳ quan trọng):
Nếu chỉ gộp bình thường, nó có thể tạo thành một đường thẳng dài ngoằng -> Tìm Trưởng nhóm mất `O(n)`. Để đạt tốc độ thần thánh `O(1)`, ta dùng 2 kỹ thuật:
- **Union by Rank (Gộp theo Cấp bậc):** Trưởng nhóm nào có quân đông hơn (cây cao hơn) sẽ thu phục Trưởng nhóm có quân ít hơn.
- **Path Compression (Nén đường):** Khi thực hiện Find(x), trên đường đi tìm Trưởng nhóm tối cao, ta chỉnh luôn cho x trỏ trực tiếp vào Trưởng nhóm tối cao. Lần sau gọi Find(x) mất đúng `O(1)`.

### Big O Analysis (Với 2 tối ưu)

| Thao tác | Độ phức tạp | Giải thích |
|----------|-------------|------------|
| Find | **O(α(n))** | Gần bằng **O(1)**. α(n) là hàm Inverse Ackermann, tăng siêu chậm. |
| Union| **O(α(n))** | Gần bằng **O(1)**. |

---

## 2. Ứng dụng thực tế

Union-Find không phải là cấu trúc hay dùng khi build Web. Nó thuộc mảng "Phỏng vấn Thuật toán" và System Design mức sâu:
- **Xác định các thành phần liên thông (Connected Components):** Đếm số nhóm bạn chơi chung (Communities) trên MXH. Nhanh và tốn ít RAM hơn thuật toán DFS rất nhiều.
- **Thuật toán Kruskal:** Tìm Cây khung nhỏ nhất (Minimum Spanning Tree) - Dùng để thiết kế mạng cáp quang nối các thành phố sao cho rẻ nhất.
- **Xử lý Đồ thị động:** Khi các cạnh được thêm liên tục vào đồ thị, làm sao biết khi nào đồ thị tạo thành một Vòng lặp (Cycle)? Union-Find bắt Cycle siêu mượt.

---

## 3. Code Implementation

Cách code chuẩn mực, ngắn gọn và "đẹp" nhất của Union-Find (Với Path Compression và Union by Rank).

::: code-group

```javascript [JavaScript]
class UnionFind {
  constructor(size) {
    // Array lưu ID của Trưởng nhóm. Ban đầu ai cũng tự làm Trưởng nhóm của mình
    this.parent = new Array(size);
    // Lưu "Cấp bậc" (chiều cao) của nhóm
    this.rank = new Array(size).fill(0);
    
    for (let i = 0; i < size; i++) {
      this.parent[i] = i;
    }
  }

  // 1. Phép toán FIND với Nén Đường (Path Compression)
  find(x) {
    if (this.parent[x] !== x) {
      // Đệ quy tìm lên trên, và gán lại parent trực tiếp là Trưởng nhóm tối cao
      this.parent[x] = this.find(this.parent[x]);
    }
    return this.parent[x];
  }

  // 2. Phép toán UNION với Gộp theo Cấp (Union by Rank)
  union(x, y) {
    const rootX = this.find(x);
    const rootY = this.find(y);

    // Đã cùng nhóm, không cần gộp
    if (rootX === rootY) return false;

    // Nhóm X to hơn -> Y đầu hàng X
    if (this.rank[rootX] > this.rank[rootY]) {
      this.parent[rootY] = rootX;
    } 
    // Nhóm Y to hơn -> X đầu hàng Y
    else if (this.rank[rootX] < this.rank[rootY]) {
      this.parent[rootX] = rootY;
    } 
    // Hai nhóm bằng nhau -> Y đầu hàng X, X thăng cấp
    else {
      this.parent[rootY] = rootX;
      this.rank[rootX]++;
    }
    
    return true; // Gộp thành công
  }

  // Helper check xem 2 người có cùng nhóm không
  connected(x, y) {
    return this.find(x) === this.find(y);
  }
}

// === Test ===
// 5 người từ 0 đến 4
const uf = new UnionFind(5);
uf.union(0, 1);
uf.union(1, 2);
uf.union(3, 4);

console.log(uf.connected(0, 2)); // true (Chơi chung)
console.log(uf.connected(0, 4)); // false (Khác nhóm)

uf.union(2, 4); // 2 nhóm sáp nhập!
console.log(uf.connected(0, 4)); // true
```
:::

## 4. Lời khuyên phỏng vấn
Rất nhiều người bị bối rối giữa việc: "Khi nào dùng BFS/DFS để tìm Connected Components, và khi nào dùng Union-Find?".
- Nếu đề bài cho một **đồ thị TĨNH** (Cho trước mảng cạnh) và bảo bạn đếm số cụm -> DFS/BFS.
- Nếu đề bài cho **đồ thị ĐỘNG** (Người ta cứ đưa thêm cạnh, thêm đỉnh theo thời gian) và liên tục hỏi "A và B có chơi chung không?" -> **Union-Find** là lựa chọn vô địch.
