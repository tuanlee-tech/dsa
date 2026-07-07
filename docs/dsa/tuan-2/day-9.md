# Day 9: Heap + Trending Topics

> 💡 **Pattern tuần này**: *"Scale không phải là chạy nhanh hơn — là chọn đúng cách tổ chức dữ liệu để không phải chạy lại từ đầu."*

## 🎬 Tình Huống ConnectMe

> *"CEO muốn có mục 'Top 10 Hashtag Đang Hot Nhất' bên phải giao diện (Trending Topics). User tạo ra hàng ngàn hashtag mỗi giây. Nếu dùng Array + Sort toàn bộ hashtag thì quá chậm O(n log n). Cần một cách lấy ra Top 10 nhanh nhất!"*

**Tuần này:** Scale | **Ngày:** 9/30 | **Độ khó:** Medium | **Thời gian:** 30 phút đọc + 45 phút thực hành

---

## 🧠 Phần 1: DSA — Heap (Priority Queue)

### 1.1. Khái niệm cốt lõi

**Analogy:** Phòng cấp cứu bệnh viện. Không phải ai đến trước được khám trước (Queue), mà là ai "nặng" nhất được khám trước (Priority Queue). 

**Heap** là một dạng cây nhị phân (thường được lưu trong Array) thỏa mãn tính chất:
- **Max Heap:** Cha luôn >= con. Root (đỉnh cây) là giá trị lớn nhất.
- **Min Heap:** Cha luôn <= con. Root là giá trị nhỏ nhất.

Dù cây thay đổi thế nào, phần tử lớn nhất/nhỏ nhất luôn nổi lên bề mặt!

### 1.2. Big O Analysis

| Thao tác | Độ phức tạp | Giải thích |
|----------|-------------|------------|
| Insert | O(log n) | Thêm vào cuối, Bubble Up lên |
| Extract Max/Min | O(log n) | Lấy Root, đưa phần tử cuối lên thay, Sink Down xuống |
| Find Max/Min | O(1) | Luôn nằm ở Root `arr[0]` |

**Khi nào dùng Heap?**
- ✅ Bài toán Top-K (K elements lớn nhất/nhỏ nhất)
- ✅ Tìm giá trị lớn nhất/nhỏ nhất liên tục trong luồng dữ liệu thay đổi (Data Stream)
- ✅ Thuật toán Dijkstra (Đường đi ngắn nhất - học ở Tuần 4)

### 1.3. Code Implementation (Bài toán Top K)

Bài toán: Có 1 triệu hashtags, tìm Top 10 hashtag hot nhất. Dùng **Min Heap** size K (10). Vì phần tử nhỏ nhất luôn ở gốc, hễ có phần tử mới to hơn gốc, ta đẩy gốc ra và nhét phần tử mới vào.

::: code-group

```python [Python]
import heapq

# Python có sẵn heapq (Mặc định là Min Heap)
def get_top_k_hashtags(hashtags, k=10):
    # Lưu tần suất hashtag
    freq = {}
    for tag in hashtags:
        freq[tag] = freq.get(tag, 0) + 1
        
    # Tạo Min Heap chứa tuple (frequency, hashtag)
    min_heap = []
    
    for tag, count in freq.items():
        heapq.heappush(min_heap, (count, tag))
        # Nếu heap to hơn K, pop thằng nhỏ nhất ra
        if len(min_heap) > k:
            heapq.heappop(min_heap)
            
    # Phần tử còn lại trong Heap chính là Top K
    # (Nhưng theo thứ tự từ nhỏ đến lớn)
    return sorted([tag for count, tag in min_heap], reverse=True, key=lambda x: freq[x])

tags = ["#js", "#python", "#js", "#go", "#js", "#python", "#rust"]
print(get_top_k_hashtags(tags, k=2)) # ['#js', '#python']
```

```javascript [JavaScript]
// JS không có sẵn Heap built-in, ta thường dùng Array cho K nhỏ
// Hoặc tự viết class MinHeap
// Ở quy mô System, ta sẽ dùng Redis Sorted Set (bên dưới)
```

:::

---

## 🏗️ Phần 2: System Design — Trending Hashtags (Redis)

Trong thực tế hệ thống phân tán với hàng ngàn request mỗi giây, ta không giữ Heap trong bộ nhớ của NodeJS server. Ta dùng **Redis**.

Redis có kiểu dữ liệu **Sorted Set (ZSET)**. Bên dưới, ZSET được cài đặt bằng kết hợp Hash Table (để tra ID) + **Skip List** (để giữ thứ tự theo điểm số O(log N)). ZSET hoạt động gần giống một Priority Queue.

```bash
# User dùng hashtag #javascript -> Tăng điểm
ZINCRBY trending_tags 1 "javascript"
ZINCRBY trending_tags 1 "python"

# Lấy Top 10 hashtag nhanh chóng (O(log N + K))
ZREVRANGE trending_tags 0 9 WITHSCORES
```

### 2.1. Time-window Aggregation (Trending trong 24h)
Trending không phải là đếm từ lúc lập trình. Cần lấy Top 10 trong 24 giờ qua. 
- Chia thời gian thành các "bucket" (mỗi giờ một ZSET).
- Mỗi giờ hợp nhất (ZUNIONSTORE) các ZSET lại để ra Trending hiện tại.

---

## 🧪 Phần 4: Thử Thách

::: tip 🎯 Bài tập 1: Kth Largest Element in an Array (LeetCode #215 - Medium)
Tìm số lớn thứ K trong mảng (Không dùng method sort() có sẵn). Hãy thử làm bằng Min Heap.
:::

::: warning 🎯 Bài tập 2: Top K Frequent Elements (LeetCode #347 - Medium)
Cho mảng, trả về K phần tử xuất hiện nhiều nhất (Tương tự code Python bên trên).
:::

---
## 📋 Checklist Tự Đánh Giá
- [ ] Hiểu tính chất của Max Heap / Min Heap
- [ ] Biết tại sao bài toán Top-K lại dùng Min Heap size K thay vì sort Array
- [ ] Hiểu ứng dụng của Redis Sorted Set cho tính năng Leaderboard/Trending

**Ngày tiếp theo:** [Day 10: Graph + BFS + Mutual Friends →](/dsa/tuan-2/day-10)
