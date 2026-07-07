# Heap / Priority Queue (Hàng Đợi Ưu Tiên)

> 💡 **Khái niệm**: Heap là một Cây Nhị Phân đặc biệt (Thường là Cây nhị phân hoàn chỉnh - Complete Binary Tree), nơi mà Nút Cha luôn có giá trị lớn hơn (hoặc nhỏ hơn) các Nút Con. Nổi tiếng với việc lấy ra phần tử Lớn Nhất (hoặc Nhỏ Nhất) trong bộ dữ liệu với tốc độ **O(1)**.

*(Lưu ý: Nội dung này kết hợp lý thuyết cho [Day 9: Heap + Trending Topics](/dsa/tuan-2/day-9) trong Lộ trình 30 ngày).*

## 1. Khái niệm cốt lõi

**Analogy (Hình ảnh ẩn dụ):**
Phòng cấp cứu bệnh viện. Giám đốc bệnh viện không quan tâm ai đến trước ai đến sau (Queue), họ chỉ quan tâm bệnh nhân nào *nguy kịch nhất (Priority cao nhất)*. Bệnh nhân nguy kịch nhất luôn được xếp nằm ở chiếc giường số 1 (Đỉnh - Root).

**Phân loại:**
- **Max Heap:** Cha luôn $\ge$ Con. Nút Root chứa giá trị **LỚN NHẤT**.
- **Min Heap:** Cha luôn $\le$ Con. Nút Root chứa giá trị **NHỎ NHẤT**.

**Tại sao dùng Array để biểu diễn Heap?**
Dù là một "Cây", Heap trong code thường không dùng Pointer `left/right`. Vì nó là cây hoàn chỉnh, ta có thể nhét nó phẳng vào một Array bằng toán học:
- Vị trí con trái của Nút `i` = `2 * i + 1`
- Vị trí con phải của Nút `i` = `2 * i + 2`
- Vị trí cha của Nút `i` = `Math.floor((i - 1) / 2)`

### Big O Analysis

| Thao tác | Độ phức tạp | Giải thích |
|----------|-------------|------------|
| Find Max/Min | **O(1)** | Luôn nằm ở index 0 (Root) |
| Insert | **O(log n)** | Thêm vào cuối mảng -> Nổi bọt lên trên (Bubble Up) |
| Extract Max/Min | **O(log n)** | Lấy Root ra -> Đưa phần tử cuối lên thay Root -> Chìm xuống (Sink Down) |

---

## 2. Ứng dụng trong ConnectMe & System

- **Tính năng Trending / Leaderboard:** Tìm Top 10 Hashtag hot nhất, Top 10 User nhiều point nhất (Tìm K phần tử lớn nhất - Top K Problem).
- **Merge K Sorted Lists:** Thuật toán đứng sau tính năng Fan-out on Read của Feed MXH (Trộn 1000 danh sách bài viết).
- **Thuật toán cốt lõi Dijkstra (Shortest Path):** Tìm đường đi gần nhất cho Grab/Uber. (Node ưu tiên nhất là Node có khoảng cách hiện tại ngắn nhất - dùng Min Heap).
- **Rate Limiting:** Dọn rác các request hết hạn sớm nhất.

---

## 3. Code Implementation

Đa số ngôn ngữ (Python, C++, Java) đều cung cấp sẵn thư viện Heap/Priority Queue. Tuy nhiên Javascript thì KHÔNG CÓ! Bạn sẽ phải tự code class MinHeap nếu phỏng vấn bằng Javascript.

::: code-group

```javascript [JavaScript (Min Heap Căn bản)]
class MinHeap {
  constructor() {
    this.heap = [];
  }

  // O(1)
  getMin() {
    return this.heap[0];
  }

  // O(log n)
  insert(value) {
    this.heap.push(value);
    this._bubbleUp(this.heap.length - 1);
  }

  // O(log n)
  extractMin() {
    if (this.heap.length === 0) return null;
    if (this.heap.length === 1) return this.heap.pop();

    const min = this.heap[0];
    this.heap[0] = this.heap.pop(); // Lấy thằng cuối lên thay thế Root
    this._sinkDown(0);
    return min;
  }

  _bubbleUp(index) {
    while (index > 0) {
      let parentIdx = Math.floor((index - 1) / 2);
      // Nếu Con lớn hơn Cha -> Đã đúng trật tự Min Heap
      if (this.heap[index] >= this.heap[parentIdx]) break;
      
      // Hoán đổi
      [this.heap[index], this.heap[parentIdx]] = [this.heap[parentIdx], this.heap[index]];
      index = parentIdx;
    }
  }

  _sinkDown(index) {
    const length = this.heap.length;
    while (true) {
      let leftIdx = 2 * index + 1;
      let rightIdx = 2 * index + 2;
      let smallest = index;

      if (leftIdx < length && this.heap[leftIdx] < this.heap[smallest]) {
        smallest = leftIdx;
      }
      if (rightIdx < length && this.heap[rightIdx] < this.heap[smallest]) {
        smallest = rightIdx;
      }
      
      if (smallest === index) break; // Đã đúng chỗ

      // Hoán đổi
      [this.heap[index], this.heap[smallest]] = [this.heap[smallest], this.heap[index]];
      index = smallest;
    }
  }
}
```

```python [Python (Heapq)]
# Python là chúa tể Heap, 1 dòng là xong
import heapq

# Mặc định là Min Heap
numbers = [5, 2, 8, 1, 9]
heapq.heapify(numbers) # O(N) In-place transformation

print(heapq.heappop(numbers)) # 1 (Lấy ra nhỏ nhất)
heapq.heappush(numbers, 0) # Insert O(log N)
print(numbers[0]) # 0 (Xem số nhỏ nhất - getMin)
```
:::

## 4. Kỹ thuật phỏng vấn: Bài toán Top-K (Mô tip sát thủ)
Khi đề bài yêu cầu tìm **"K phần tử Lớn Nhất"** trong một tập N phần tử. Mọi người hay gọi `array.sort()` mất O(N log N).
Tuy nhiên, dùng Heap chỉ mất `O(N log K)`.
**Bí quyết:** 
- Đừng dùng Max Heap. Hãy dùng **Min Heap có kích thước giới hạn K**.
- Duyệt qua N phần tử, nhét vào Min Heap.
- Vì giới hạn K phần tử, khi nhét phần tử thứ K+1, ta Pop (đuổi) thằng nhỏ nhất ở Root ra.
- Kết quả: Những thằng bị đuổi toàn là rác nhỏ lẻ. K phần tử còn trụ lại trong Min Heap chính là K phần tử to nhất!
