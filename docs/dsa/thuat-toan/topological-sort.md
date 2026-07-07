# Topological Sort (Sắp Xếp Định Vị Topo)

> 💡 **Khái niệm**: Khi bạn đối mặt với một mạng lưới các công việc bị RÀNG BUỘC bởi nhau (Phải làm A xong mới được làm B). Topological Sort chính là thuật toán sinh ra danh sách thứ tự hoàn hảo để bạn thực thi các công việc đó mà không bị vấp ngã.

*(Nội dung này mở rộng kiến thức cốt lõi cho [Day 26: Task Scheduler](/dsa/tuan-4/day-26)).*

## 1. Khái niệm cốt lõi

**Điều kiện kiên quyết:** Thuật toán này CHỈ chạy được trên Đồ thị **DAG (Directed Acyclic Graph)** - Tức là Đồ thị Có hướng và KHÔNG có chu trình (vòng lặp). (Nếu A bắt buộc làm trước B, B bắt buộc làm trước C, nhưng C lại bắt buộc làm trước A thì vô phương cứu chữa!).

**Analogy (Hình ảnh ẩn dụ):**
Mặc quần áo vào buổi sáng:
- Quần lót (A) phải mặc trước Quần dài (B).
- Vớ (C) phải mang trước Giày (D).
- Quần dài (B) phải mặc trước Giày (D).
Topological Sort sẽ vạch ra cho bạn thứ tự: `A -> C -> B -> D`. Lưu ý, thứ tự này không duy nhất (Có thể mang Vớ trước rồi mới mặc Quần lót: `C -> A -> B -> D`).

### Big O Analysis

| Thao tác | Độ phức tạp | Giải thích |
|----------|-------------|------------|
| Thời gian| **O(V + E)** | Duyệt qua mọi Đỉnh và mọi Cạnh y như DFS/BFS. |
| Không gian| **O(V)** | Tốn RAM chứa kết quả và mảng lưu bậc (In-degree) hoặc stack (DFS). |

---

## 2. Ứng dụng trong ConnectMe & System

- **Quản lý Package (NPM, Webpack):** Khi gõ `npm install React`, NPM tải React. React nói "Tôi cần Lodash". Webpack dùng Topological Sort để đảm bảo tải và nhúng thư viện `Lodash` vào file bundle TRƯỚC KHI nhúng mã nguồn `React`.
- **Hệ thống Build CI/CD (GitHub Actions, Jenkins):** Định nghĩa Job B cần Job A, Job C cần Job A. Hệ thống sẽ dàn xếp thứ tự chạy hoặc chạy song song Job B và C.
- **Airflow / Data Pipeline:** Các công cụ xử lý Dữ liệu lớn quy định DAG: Phải crawl data xong mới Extract, Extract xong mới Load.
- **Hệ điều hành:** Lên lịch tiến trình (Task Scheduling) giải quyết deadlock.

---

## 3. Code Implementation

Có 2 phương pháp kinh điển để giải Topological Sort:
1. **Thuật toán Kahn (Sử dụng BFS - Khuyên dùng):** Trực quan, dễ code, dễ tìm vòng lặp.
2. **Sử dụng DFS:** Thanh lịch, ngắn gọn, nhưng lằng nhằng trong việc bắt Vòng lặp.

Dưới đây là **Thuật toán Kahn (In-degree)** - Cực kỳ xuất hiện nhiều trong đề phỏng vấn (Vd: Khóa học LeetCode - Course Schedule).

**Ý tưởng Kahn:**
- Tính `In-degree` (Bậc vào) của mọi đỉnh. Đỉnh có Bậc vào = 0 nghĩa là "Không có môn điều kiện tiên quyết nào". Đỉnh này có thể bắt đầu làm ngay!
- Bỏ tất cả đỉnh Bậc 0 vào Queue.
- Rút Đỉnh ở Queue ra xử lý. Khi xử lý xong, đi thăm các đỉnh bị phụ thuộc vào nó, và **GIẢM BẬC VÀO CỦA ĐỈNH ĐÓ ĐI 1**. (Tương đương việc "Môn điều kiện tiên quyết đã hoàn thành").
- Đỉnh nào vừa bị giảm mà Bậc vào biến thành 0 -> Cho vào Queue làm tiếp.

::: code-group

```javascript [JavaScript (Kahn's Algorithm)]
function topologicalSortKahn(vertices, edges) {
  // 1. Khởi tạo đồ thị và In-degree
  const adjList = new Map();
  const inDegree = new Map();
  
  for (let v of vertices) {
    adjList.set(v, []);
    inDegree.set(v, 0);
  }
  
  for (let edge of edges) {
    const [from, to] = edge; // from phải xong trước to
    adjList.get(from).push(to);
    inDegree.set(to, inDegree.get(to) + 1); // Tăng bậc vào của 'to'
  }

  // 2. Gom các đỉnh Không phụ thuộc (In-degree = 0) vào Queue
  const queue = [];
  for (let [node, degree] of inDegree.entries()) {
    if (degree === 0) queue.push(node);
  }

  const result = [];
  let processedNodes = 0;

  // 3. Xử lý hàng đợi (Giống BFS)
  while (queue.length > 0) {
    const current = queue.shift();
    result.push(current);
    processedNodes++;

    // Đi giảm trừ nợ môn tiên quyết cho đám con
    const neighbors = adjList.get(current) || [];
    for (let neighbor of neighbors) {
      inDegree.set(neighbor, inDegree.get(neighbor) - 1); // Trừ 1
      
      // Nếu con đã trả xong mọi nợ nần tiên quyết, cho nó vào Queue
      if (inDegree.get(neighbor) === 0) {
        queue.push(neighbor);
      }
    }
  }

  // 4. Phát hiện Cycle (Vòng lặp)
  // Nếu xử lý không hết số lượng Đỉnh, tức là có vòng lặp bị kẹt!
  if (processedNodes !== vertices.length) {
    throw new Error("Đồ thị có chu trình (Cycle). Không thể Topological Sort!");
  }

  return result;
}

// TEST
const tasks = ['A', 'B', 'C', 'D'];
// B và C cần A. D cần B và C.
const deps = [ ['A', 'B'], ['A', 'C'], ['B', 'D'], ['C', 'D'] ];
console.log(topologicalSortKahn(tasks, deps)); 
// Có thể in ra: [ 'A', 'B', 'C', 'D' ] hoặc [ 'A', 'C', 'B', 'D' ]
```
:::

## 4. Lời khuyên phỏng vấn
- Cứ thấy bài toán nào có các từ khóa: **"Dependency", "Prerequisite", "Order", "Task Scheduling"** -> Nghĩ ngay đến Topological Sort!
- Nếu bài toán bắt In ra Kết Quả -> Dùng Topological Sort.
- Nếu bài toán chỉ hỏi: "Học sinh có thể tốt nghiệp được hay không?" (Chỉ cần True/False) -> Bản chất bài toán là **Cycle Detection (Phát hiện chu trình)** trong Đồ thị có hướng. Thuật toán Kahn ở bước số 4 kiểm tra vòng lặp siêu mượt.
