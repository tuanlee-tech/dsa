# Strongly Connected Components (SCC)

> 💡 **Khái niệm**: Trong Đồ thị có hướng (Directed Graph), một **Thành Phần Liên Thông Mạnh (SCC - Strongly Connected Component)** là một nhóm (cụm) các đỉnh mà từ *bất kỳ đỉnh nào* trong nhóm, bạn cũng có thể đi đến *mọi đỉnh khác* trong chính nhóm đó.

## 1. Khái niệm cốt lõi

**Analogy (Hình ảnh ẩn dụ):**
Tưởng tượng mạng xã hội Twitter (X) là một Đồ thị có hướng (Follow là đường 1 chiều).
- A follow B, B follow C, C follow A. 
- => 3 người này tạo thành một **SCC**. Họ là một "nhóm bạn thân chơi vòng tròn", ai cũng nhận được thông điệp của ai.
- A follow D, nhưng D không follow ai cả. 
- => D không thuộc nhóm SCC trên, vì từ D không thể đi ngược về A.

**Lợi ích của việc gom SCC:**
Một đồ thị khổng lồ (vài tỷ node) thường có cấu trúc rất lằng nhằng (Spaghetti). Nếu bạn gom từng "Nhóm bạn thân" (SCC) lại thành một đỉnh bự (Super Node), toàn bộ đồ thị bỗng nhiên biến thành một cái **Cây không có vòng lặp (DAG)** siêu gọn gàng.

### 2 Thuật toán kinh điển giải quyết SCC:
- **Kosaraju's Algorithm:** Dùng 2 lần gọi DFS. Cực kỳ dễ hiểu, logic rõ ràng.
- **Tarjan's Algorithm:** Chỉ dùng 1 lần DFS duy nhất. Nhanh hơn nhưng khó hiểu vì dùng đệ quy low-link values. (Thường dùng trong các kỳ thi Thi đấu Tin học).

---

## 2. Ứng dụng trong System Design

- **Gợi ý Kết bạn / Group (Facebook/LinkedIn):** Phân cụm những người dùng có tương tác vòng tròn mạnh mẽ để gợi ý họ lập Group chung hoặc gợi ý bạn bè cho nhau.
- **Tìm lỗi trong Build Dependency:** Nếu Hệ thống Build (Docker/NPM) báo lỗi "Circular Dependency" (Phụ thuộc vòng tròn). Code SCC sẽ chạy để in ra Mảng chứa chính xác các Package nào đang gọi vòng tròn lẫn nhau để Dev vào sửa.
- **Phân tích hệ thống sinh thái (Ecology):** Trong mạng lưới thức ăn (Cỏ -> Dê -> Sói -> Vi khuẩn -> Cỏ). SCC giúp tìm ra các chu trình khép kín để đảm bảo cân bằng sinh thái.

---

## 3. Thuật toán Kosaraju (Ý tưởng & Pseudocode)

Kosaraju có 3 bước kỳ diệu. Bước 2 (Đảo ngược đồ thị) là thiên tài.

**Bước 1:** Gọi DFS bình thường từ mọi đỉnh chưa thăm. Khi một đỉnh hoàn thành xong mọi nhánh con của nó (hết đường đi), ta đẩy nó vào một **Stack**. 
*(Mục đích: Đỉnh nào nằm TRÊN CÙNG Stack chắc chắn là "Đầu tàu" - ít phụ thuộc vào ai nhất).*

**Bước 2:** Lấy Đồ thị G ban đầu, **ĐẢO NGƯỢC CHIỀU MŨI TÊN (Transpose Graph)**. 
*(Ví dụ `A -> B` biến thành `B -> A`). Sự vi diệu ở đây là: Việc đảo ngược đồ thị KHÔNG làm thay đổi các nhóm SCC. Nếu A,B,C đi thành vòng tròn, thì đi ngược lại nó vẫn là vòng tròn.*

**Bước 3:** Rút từng đỉnh trên cùng của **Stack** ra. Gọi DFS thêm 1 lần nữa trên **Đồ thị đã bị đảo chiều**. Mỗi lần gọi DFS quét được bao nhiêu đỉnh, thì đó chính là 1 cụm SCC.

::: code-group

```javascript [JavaScript (Kosaraju's Pseudo Code)]
function kosaraju(V, adj) {
  const stack = [];
  const visited = new Array(V).fill(false);

  // 1. DFS Lần 1 để nhồi vào Stack (Đỉnh xong muộn nhất nằm trên cùng)
  function dfs1(u) {
    visited[u] = true;
    for (let v of adj[u]) {
      if (!visited[v]) dfs1(v);
    }
    stack.push(u); // Nhồi vào stack sau khi duyệt xong mọi con
  }

  for (let i = 0; i < V; i++) {
    if (!visited[i]) dfs1(i);
  }

  // 2. Tạo đồ thị ĐẢO CHIỀU (Transpose)
  const revAdj = Array.from({length: V}, () => []);
  for (let u = 0; u < V; u++) {
    for (let v of adj[u]) {
      revAdj[v].push(u); // Bắn mũi tên ngược lại
    }
  }

  // 3. DFS Lần 2 trên Đồ thị đảo chiều theo thứ tự của Stack
  visited.fill(false); // Reset visited
  const sccList = [];

  function dfs2(u, currentSCC) {
    visited[u] = true;
    currentSCC.push(u);
    for (let v of revAdj[u]) {
      if (!visited[v]) dfs2(v, currentSCC);
    }
  }

  // Rút từ đỉnh Stack
  while (stack.length > 0) {
    let u = stack.pop();
    if (!visited[u]) {
      const currentSCC = [];
      dfs2(u, currentSCC); // Quét ra được 1 cụm!
      sccList.push(currentSCC);
    }
  }

  return sccList;
}
```
:::

## 4. Ghi chú Phỏng vấn
- Bài toán liên quan đến "Chu trình" (Cycle) trong Đồ thị có hướng luôn xoay quanh 2 thứ:
  - Nếu cần kiểm tra **CÓ** chu trình hay không: Dùng *Topological Sort* (Kahn).
  - Nếu cần **TÌM CHÍNH XÁC** các đỉnh nào tạo thành chu trình (Ai chơi với ai): Dùng *SCC* (Kosaraju hoặc Tarjan).
