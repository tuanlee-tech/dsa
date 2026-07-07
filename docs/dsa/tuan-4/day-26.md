# Day 26: Topological Sort + Job Scheduler

> 💡 **Pattern tuần này**: *"Production = khi mọi thứ có thể fail. Resilience là thiết kế cho failure, không phải chống failure."*

## 🎬 Tình Huống ConnectMe

> *"Hệ thống CI/CD Build của team đang rối tung. Để deploy ConnectMe, cần phải Build Frontend, Build Backend, Run Test, Push Docker, Deploy. Frontend phụ thuộc vào UI Library. Backend phụ thuộc vào Database. Nếu chạy theo thứ tự ngẫu nhiên sẽ văng lỗi 'Dependency Not Found'. Làm sao để lập lịch (Schedule) các task phụ thuộc nhau một cách chính xác?"*

**Tuần này:** Resilience | **Ngày:** 26/30 | **Độ khó:** Medium | **Thời gian:** 30 phút đọc + 45 phút thực hành

---

## 🧠 Phần 1: DSA — Topological Sort (Sắp xếp Topo)

### 1.1. Khái niệm cốt lõi

**Bài toán:** Cho một tập hợp các công việc và các điều kiện ràng buộc (A phải làm xong trước B). Hãy tìm một thứ tự thực hiện hợp lý.

**Directed Acyclic Graph (DAG):** Đồ thị có hướng (Directed) và KHÔNG CÓ CHU TRÌNH (Acyclic). Nếu có chu trình (A đợi B, B đợi A), hệ thống sẽ bị Deadlock (Kẹt cứng vô hạn).

**Topological Sort:** Sắp xếp các Node trên một đường thẳng sao cho: Mọi cạnh đều trỏ từ TRÁI sang PHẢI.

### 1.2. Khái niệm In-degree (Bậc vào)
- In-degree là số lượng mũi tên TRỎ VÀO một Node.
- In-degree = 0 nghĩa là công việc này không phụ thuộc ai cả → Có thể làm ngay.

### 1.3. Code Implementation (Kahn's Algorithm)

Thuật toán Kahn dùng Queue (BFS style):
1. Tính In-degree của tất cả các Node.
2. Đưa tất cả các Node có `In-degree == 0` vào Queue.
3. Lấy 1 Node khỏi Queue (coi như làm xong task này), thêm vào mảng Result.
4. "Xóa" các cạnh trỏ từ Node vừa làm xong đến các Node hàng xóm (Giảm `In-degree` của hàng xóm đi 1).
5. Nếu hàng xóm nào có `In-degree == 0`, đưa tiếp vào Queue. Lặp lại bước 3.
6. Nếu vòng lặp kết thúc mà mảng Result chưa đủ Node → Có chu trình (Deadlock).

::: code-group

```javascript [JavaScript]
function topologicalSort(numTasks, prerequisites) {
  // prerequisites = [[1, 0], [2, 0], [3, 1], [3, 2]] (Muốn làm 1 phải làm 0 trước)
  
  const adjList = new Map();
  const inDegree = new Array(numTasks).fill(0);
  
  // Khởi tạo đồ thị
  for (let i = 0; i < numTasks; i++) adjList.set(i, []);
  
  // Build đồ thị và tính In-degree
  for (const [task, prereq] of prerequisites) {
    adjList.get(prereq).push(task); // prereq trỏ tới task
    inDegree[task]++;
  }
  
  // Đưa các task không phụ thuộc ai (In-degree = 0) vào Queue
  const queue = [];
  for (let i = 0; i < numTasks; i++) {
    if (inDegree[i] === 0) queue.push(i);
  }
  
  const order = [];
  
  while (queue.length > 0) {
    const currentTask = queue.shift();
    order.push(currentTask);
    
    // Khám phá hàng xóm
    const neighbors = adjList.get(currentTask);
    for (const neighbor of neighbors) {
      inDegree[neighbor]--; // Xóa cạnh
      
      if (inDegree[neighbor] === 0) {
        queue.push(neighbor); // Neighbor đã sẵn sàng
      }
    }
  }
  
  // Check chu trình
  if (order.length !== numTasks) {
    throw new Error("Phát hiện Deadlock (Cycle). Không thể hoàn thành.");
  }
  
  return order;
}

// 0: Setup DB, 1: Build Backend, 2: Build UI, 3: Build Frontend, 4: Deploy
const deps = [
  [1, 0], // Backend đợi DB
  [3, 2], // Frontend đợi UI
  [3, 1], // Frontend đợi Backend (để lấy API spec)
  [4, 3]  // Deploy đợi Frontend
];

console.log(topologicalSort(5, deps)); // [0, 2, 1, 3, 4]
```
:::

---

## 🏗️ Phần 2: System Design — Task Scheduler & Workflow Engine

Thuật toán Topological Sort là trái tim của các hệ thống:
1. **Trình quản lý Package:** `npm install`, `apt-get` cài cắm thư viện.
2. **Data Pipeline (Airflow, Luigi):** Chạy luồng xử lý dữ liệu Big Data.
3. **Infrastructure as Code (Terraform):** Khởi tạo AWS VPC trước khi tạo EC2, tạo EC2 xong mới cài RDS.

### Distributed Task Queue (Celery / BullMQ)
Trong thực tế, khi Task 0 chạy xong, Workflow Engine sẽ bắn một Event (ví dụ qua Redis/Kafka) để báo cho các Worker chạy Task 1 và Task 2. Nhờ đó, Task 1 và Task 2 (nếu In-degree cùng = 0) có thể chạy **song song (Concurrency)** trên 2 server khác nhau, tiết kiệm thời gian Build.

---

## 🧪 Phần 4: Thử Thách

::: tip 🎯 Bài tập 1: Course Schedule (LeetCode #207 - Medium)
Cho số lượng khóa học và danh sách điều kiện tiên quyết (Prerequisites). Chỉ cần trả về True/False xem sinh viên có thể hoàn thành tất cả các khóa học không. (Thực chất là bài toán tìm Chu trình trong đồ thị có hướng).
:::

::: warning 🎯 Bài tập 2: Course Schedule II (LeetCode #210 - Medium)
Giống bài 1, nhưng yêu cầu in ra thứ tự các môn học (Chính là đoạn code mẫu bên trên).
:::

---
## 📋 Checklist Tự Đánh Giá
- [ ] Hiểu khái niệm Đồ thị có hướng không có chu trình (DAG)
- [ ] Biết In-degree là gì và cách dùng Queue (Thuật toán Kahn) để duyệt Topo
- [ ] Biết ứng dụng của Topological Sort trong thực tế (CI/CD, npm, Airflow)

**Ngày tiếp theo:** [Day 27: External Sort + MapReduce + Log Analysis →](/dsa/tuan-4/day-27)
